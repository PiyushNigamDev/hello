
import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  BedDouble,
  CalendarDays,
  Users,
  Search,
  ChevronDown,
  MapPin,
  Star,
  Plane,
  ArrowRightLeft,
  House,
  BriefcaseBusiness,
  Hotel,
  Minus,
  Plus,
  Luggage,
  TrainFront,
} from "lucide-react";

// Reusable counter row for guests, rooms and travelers
const CounterRow = ({ title, subtitle, value, onMinus, onPlus, minimum = 0 }) => (
  <div className="flex items-center justify-between border-b border-gray-100 py-3 last:border-0">
    <div>
      <p className="text-sm font-bold text-[#102D52]">{title}</p>
      <p className="text-xs text-gray-500">{subtitle}</p>
    </div>

    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={onMinus}
        disabled={value <= minimum}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 text-[#102D52] transition hover:border-[#F28A32] hover:text-[#F28A32] disabled:opacity-30"
      >
        <Minus size={14} />
      </button>

      <span className="w-5 text-center text-sm font-bold text-[#102D52]">
        {value}
      </span>

      <button
        type="button"
        onClick={onPlus}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 text-[#102D52] transition hover:border-[#F28A32] hover:text-[#F28A32]"
      >
        <Plus size={14} />
      </button>
    </div>
  </div>
);

const SearchField = ({ icon: Icon, label, children, className = "" }) => (
  <div
    className={`flex min-h-[68px] min-w-0 items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 py-3 transition focus-within:border-[#F28A32] ${className}`}
  >
    {Icon && <Icon size={23} className="shrink-0 text-[#102D52]" />}
    <div className="min-w-0 flex-1">
      <label className="mb-1 block text-xs font-semibold text-gray-500">
        {label}
      </label>
      {children}
    </div>
  </div>
);

const SearchButton = () => (
  <button
    type="submit"
    aria-label="Search"
    title="Search"
    className="flex min-h-[68px] items-center justify-center rounded-xl bg-[#F28A32] px-3 text-white shadow-sm transition-colors hover:bg-[#df7520] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28A32] focus-visible:ring-offset-2 active:bg-[#c96116]"
  >
    <Search size={23} strokeWidth={2.5} />
  </button>
);

const countryByCity = {
  agra: "India", ahmedabad: "India", amritsar: "India", bengaluru: "India",
  bangalore: "India", chennai: "India", delhi: "India", goa: "India",
  hyderabad: "India", jaipur: "India", kochi: "India", kolkata: "India",
  manali: "India", mumbai: "India", mysuru: "India", pune: "India",
  shimla: "India", srinagar: "India", udaipur: "India", varanasi: "India",
  dubai: "United Arab Emirates", singapore: "Singapore", london: "United Kingdom",
  paris: "France", bangkok: "Thailand", colombo: "Sri Lanka", kathmandu: "Nepal",
  male: "Maldives", "kuala lumpur": "Malaysia", tokyo: "Japan", "new york": "United States",
};

const countryImages = {
  India: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=85&w=900&auto=format&fit=crop",
  "United Arab Emirates": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=85&w=900&auto=format&fit=crop",
  Singapore: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=85&w=900&auto=format&fit=crop",
  "United Kingdom": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=85&w=900&auto=format&fit=crop",
  France: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=85&w=900&auto=format&fit=crop",
  Thailand: "https://images.unsplash.com/photo-1528181304800-259b08848526?q=85&w=900&auto=format&fit=crop",
  "Sri Lanka": "https://images.unsplash.com/photo-1586511925558-a4c1c6345ec8?q=85&w=900&auto=format&fit=crop",
  Nepal: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=85&w=900&auto=format&fit=crop",
  Maldives: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=85&w=900&auto=format&fit=crop",
  Malaysia: "https://images.unsplash.com/photo-1596422846543-75c6fc197f57?q=85&w=900&auto=format&fit=crop",
  Japan: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=85&w=900&auto=format&fit=crop",
  "United States": "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?q=85&w=900&auto=format&fit=crop",
};

export const FlightDestinationExplorer = ({ onCitySelect }) => {
  const navigate = useNavigate();
  const [flights, setFlights] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  useEffect(() => {
    const apiBase = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/+$/, "");
    fetch(`${apiBase}/flights`)
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Unable to load flights")))
      .then((result) => setFlights(Array.isArray(result.data) ? result.data : []))
      .catch(() => setFlights([]));
  }, []);

  const flightCountry = (flight, cityField, countryField) =>
    flight[countryField]?.trim() || countryByCity[flight[cityField]?.trim().toLowerCase()] || "";

  const countries = [...new Set(flights
    .map((flight) => flightCountry(flight, "toCity", "toCountry"))
    .filter(Boolean))].sort();

  const activeCountry = selectedCountry || countries[0] || "";

  const citiesByCountry = (country) => [...new Set(flights.flatMap((flight) => [
    flightCountry(flight, "fromCity", "fromCountry") === country ? flight.fromCity : null,
    flightCountry(flight, "toCity", "toCountry") === country ? flight.toCity : null,
  ]).filter(Boolean))].sort();

  const cities = citiesByCountry(activeCountry);
  const mapLocation = selectedCity ? `${selectedCity}, ${activeCountry}` : activeCountry;

  useEffect(() => {
    setSelectedCity("");
  }, [activeCountry]);

  if (!countries.length) return null;

  return (
    <section className="mb-3 overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <iframe
        title={`Map of ${mapLocation}`}
        src={`https://www.google.com/maps?q=${encodeURIComponent(mapLocation)}&output=embed`}
        className="h-56 w-full border-0 sm:h-64"
        loading="lazy"
      />

      <div className="border-y border-gray-100 bg-slate-50 p-3">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-500">Explore countries</p>
        <div className="grid grid-cols-2 gap-3 overflow-x-auto sm:grid-cols-3 lg:grid-cols-5">
          {countries.map((country) => (
            <button
              key={country}
              type="button"
              onClick={() => navigate(`/flight-destinations?country=${encodeURIComponent(country)}`)}
              onMouseEnter={() => setSelectedCountry(country)}
              className={`group relative h-32 shrink-0 overflow-hidden rounded-xl text-left shadow-sm transition ${
                activeCountry === country
                  ? "ring-2 ring-[#F28A32]"
                  : "hover:ring-2 hover:ring-orange-300"
              }`}
            >
              <img
                src={countryImages[country] || `https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=85&w=900&auto=format&fit=crop`}
                alt={country}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 px-3 py-3 text-sm font-bold text-white">{country}</span>
            </button>
          ))}
        </div>
      </div>

      {activeCountry && (
        <div className="grid md:grid-cols-[280px_1fr]">
          <div className="border-b border-gray-100 p-3 md:border-b-0 md:border-r">
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-500">Cities in {activeCountry}</p>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
              {cities.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => {
                    setSelectedCity(city);
                    onCitySelect(city);
                    navigate(`/flight-destinations?country=${encodeURIComponent(activeCountry)}&city=${encodeURIComponent(city)}`);
                  }}
                  className={`rounded-lg border px-3 py-2 text-left text-sm font-semibold transition ${
                    selectedCity === city
                      ? "border-[#F28A32] bg-orange-50 text-[#102D52]"
                      : "border-gray-200 text-gray-700 hover:border-[#F28A32]"
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
          <iframe
            title={`Selected map of ${mapLocation}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(mapLocation)}&output=embed`}
            className="h-72 w-full border-0"
            loading="lazy"
          />
        </div>
      )}
    </section>
  );
};

const Hero = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const mode = searchParams.get("mode") || "stay";

  // HOTEL / VILLA / FLIGHT + HOTEL
  const [destination, setDestination] = useState("");
  const [country, setCountry] = useState("India");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  // FLIGHT LOCATIONS
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  // FLIGHT DATES
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [tripType, setTripType] = useState("round-trip");
  const [trainClass, setTrainClass] = useState("Sleeper");

  // FLIGHT CLASS
  const [cabinClass, setCabinClass] = useState("Economy");

  // TRAVELERS
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);

  // DROPDOWNS
  const [occupancyOpen, setOccupancyOpen] = useState(false);
  const [flightTravelersOpen, setFlightTravelersOpen] = useState(false);
  const [flightHotelOpen, setFlightHotelOpen] = useState(false);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (event.target.closest?.("[data-occupancy-picker]")) return;
      setOccupancyOpen(false);
      setFlightTravelersOpen(false);
      setFlightHotelOpen(false);
    };

    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  useEffect(() => {
    const handleFlightCitySelected = (event) => {
      if (event.detail) setTo(event.detail);
    };

    window.addEventListener("flight-city-selected", handleFlightCitySelected);
    return () => window.removeEventListener("flight-city-selected", handleFlightCitySelected);
  }, []);

  // OTHER OPTIONS
  const [directFlights, setDirectFlights] = useState(false);
  const [travelForWork, setTravelForWork] = useState(false);
const [activityDestination, setActivityDestination] = useState("");
const [activityFromDate, setActivityFromDate] = useState("");
const [activityToDate, setActivityToDate] = useState("");

const [pickupLocation, setPickupLocation] = useState("");
const [transferDestination, setTransferDestination] = useState("");

const [pickupDate, setPickupDate] = useState("");
const [pickupTime, setPickupTime] = useState("");

const [returnDates, setReturnDates] = useState("");
const [returnTime, setReturnTime] = useState("");

const [transferPeople, setTransferPeople] = useState(1);



const today = new Date().toLocaleDateString("en-CA");





const handleSwapLocations = () => {
  setPickupLocation(transferDestination);
  setTransferDestination(pickupLocation);
};

const handleTransferSearch = () => {
  if (!pickupLocation.trim() || !transferDestination.trim()) {
    alert("Please enter pickup location and destination");
    return;
  }

  if (!pickupDate || !pickupTime) {
    alert("Please select pickup date and time");
    return;
  }

  if (returnDates && returnDates < pickupDate) {
    alert("Return date cannot be before pickup date");
    return;
  }

  if (returnDates && !returnTime) {
    alert("Please select return time");
    return;
  }

  if (returnTime && !returnDates) {
    alert("Please select return date");
    return;
  }

  const params = new URLSearchParams({
    type: "transfers",
    pickupLocation,
    destination: transferDestination,
    pickupDate,
    pickupTime,
    returnDate: returnDates,
    returnTime,
    people: String(transferPeople),
  });

  navigate(`/search?${params.toString()}`);
};



const handleActivitySearch = () => {
  if (!activityDestination.trim()) {
    alert("Please enter your destination");
    return;
  }

  if (!activityFromDate || !activityToDate) {
    alert("Please select both dates");
    return;
  }

  if (activityToDate <= activityFromDate) {
    alert("To Date must be after From Date");
    return;
  }

  const params = new URLSearchParams({
    type: "activities",
    destination: activityDestination,
    fromDate: activityFromDate,
    toDate: activityToDate,
  });

  navigate(`/search?${params.toString()}`);
};




  const resetCounters = () => {
    setAdults(2);
    setChildren(0);
    setRooms(1);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();
    params.set("type", mode);

    if (mode === "train") {
      if (!from.trim() || !to.trim() || !departureDate) {
        alert("Please enter your train departure, destination, and travel date.");
        return;
      }
      if (from.trim().toLowerCase() === to.trim().toLowerCase()) {
        alert("Departure and destination stations must be different.");
        return;
      }
      params.set("from", from);
      params.set("to", to);
      params.set("departureDate", departureDate);
      params.set("travelClass", trainClass);
      params.set("passengers", String(adults + children));
    } else if (mode === "flight") {
      if (!from.trim() || !to.trim()) {
        alert("Please enter your departure and destination cities.");
        return;
      }

      if (!departureDate) {
        alert("Please select your departure date.");
        return;
      }

      if (tripType === "round-trip" && !returnDate) {
        alert("Please select your return date.");
        return;
      }

      if (from.trim().toLowerCase() === to.trim().toLowerCase()) {
        alert("Departure and destination cannot be the same.");
        return;
      }

      if (tripType === "round-trip" && returnDate <= departureDate) {
        alert("Return date must be after departure date.");
        return;
      }

      params.set("from", from);
      params.set("to", to);
      params.set("tripType", tripType);
      params.set("departureDate", departureDate);
      params.set("cabinClass", cabinClass);
      params.set("adults", String(adults));
      params.set("children", String(children));
      params.set("directFlights", String(directFlights));

      if (tripType === "round-trip") {
        params.set("returnDate", returnDate);
      }
    } else if (mode === "flight-hotel") {
      if (!from.trim() || !destination.trim()) {
        alert("Please enter your departure city and destination.");
        return;
      }

      if (!departureDate || !returnDate) {
        alert("Please select your departure and return dates.");
        return;
      }

      if (returnDate <= departureDate) {
        alert("Return date must be after departure date.");
        return;
      }

      params.set("from", from);
      params.set("destination", destination);
      params.set("departureDate", departureDate);
      params.set("returnDate", returnDate);
      params.set("adults", String(adults));
      params.set("children", String(children));
      params.set("rooms", String(rooms));
      params.set("cabinClass", cabinClass);
    } else {
      if (!destination.trim()) {
        alert("Please enter your destination.");
        return;
      }

      const startDate = mode === "stay" ? checkIn : checkIn;
      const endDate = checkOut;

      if (!startDate || !endDate) {
        alert("Please select your check-in and check-out dates.");
        return;
      }

      if (startDate < today) {
        alert("Please select a valid future check-in date.");
        return;
      }

      if (endDate <= startDate) {
        alert("Check-out date must be after check-in date.");
        return;
      }

      params.set("destination", destination);
      params.set("country", country);
      params.set("checkIn", checkIn);
      params.set("checkOut", checkOut);
      params.set("adults", String(adults));
      params.set("children", String(children));
      params.set("rooms", String(rooms));

      if (mode === "stay") {
        params.set("travelForWork", String(travelForWork));
      }
    }

    navigate(`/search?${params.toString()}`);
  };

  const headingByMode = {
    stay: "Find your perfect stay.",
    flight: "Your journey starts here.",
    villa: "Find your private escape.",
    "flight-hotel": "Plan your complete holiday.",
    train: "Discover your next journey.",
    activities: "Make every trip memorable.",
    transfers: "Travel smoothly to your destination.",
  };

  const heroImageByMode = {
    stay: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=90&w=2200&auto=format&fit=crop",
    flight: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=90&w=2200&auto=format&fit=crop",
    villa: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=90&w=2200&auto=format&fit=crop",
    "flight-hotel": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=90&w=2200&auto=format&fit=crop",
    activities: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?q=90&w=2200&auto=format&fit=crop",
    transfers: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=90&w=2200&auto=format&fit=crop",
    train: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=90&w=2200&auto=format&fit=crop",
  };

  const isFlight = mode === "flight";
  const isVilla = mode === "villa";
  const isFlightHotel = mode === "flight-hotel";
  const isStay = mode === "stay";
  const isTrain = mode === "train";

  return (
    <section className="relative w-full">
      {/* HERO BACKGROUND */}
      <div
        className="relative min-h-[350px] bg-cover bg-center bg-no-repeat sm:min-h-[400px] md:aspect-[16/7] md:min-h-0 md:bg-[length:100%_100%] lg:aspect-auto lg:min-h-[400px] lg:bg-cover"
        style={{
          backgroundImage: `url('${heroImageByMode[mode] || heroImageByMode.stay}')`,
        }}
      >
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/10" />

        <div className="relative mx-auto max-w-[1200px] px-4 pb-24 pt-9 sm:px-6 sm:pb-28 sm:pt-18 lg:px-8 lg:pt-12">
          <div className="max-w-[720px] text-white">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-300/50
             bg-orange-400/15 px-4 py-2  font-bold uppercase tracking-wider text-orange-200
              backdrop-blur-sm sm:text-sm">
              <Star size={12} fill="currentColor" />
              Late Escape Deals
            </div>

            <h1 className="text-[1.65rem] font-bold leading-[1.15] tracking-tight drop-shadow-lg sm:text-3xl lg:text-[28px]">
              {headingByMode[mode] || headingByMode.stay}
              <br />
           <span className="text-orange-400 text-md">Book the trip.</span>   
            </h1>

            <button
              type="button"
              onClick={() => navigate("/offers")}
              className="mt-7 inline-flex items-center justify-center rounded-lg bg-[#F28A32] px-7 py-3 text-base font-bold
              cursor-pointer text-white shadow-xl shadow-orange-950/20 transition duration-300 hover:-translate-y-1
               hover:bg-orange-500"
            >
              Explore deals
            </button>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/35 to-transparent" />
      </div>

      {/* FLOATING SEARCH AREA */}
      <div className="relative z-20 mx-auto -mt-12 max-w-[1200px] px-3 sm:-mt-[70px] sm:px-6 lg:px-8">
        <form onSubmit={handleSearch}>
          <div className="rounded-2xl border border-[#F28A32] bg-white p-2 shadow-xl">

            {/* FLIGHT SEARCH */}
            {isFlight && (
              <div className="space-y-2">
                {/* FIRST ROW */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setTripType("round-trip")}
                      className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
                        tripType === "round-trip"
                          ? "bg-[#102D52] text-white shadow"
                          : "bg-white text-[#102D52] hover:bg-orange-50"
                      }`}
                    >
                      Round Trip
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setTripType("one-way");
                        setReturnDate("");
                      }}
                      className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
                        tripType === "one-way"
                          ? "bg-[#102D52] text-white shadow"
                          : "bg-white text-[#102D52] hover:bg-orange-50"
                      }`}
                    >
                      One-Way Trip
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-2">
                      <label className="text-xs font-bold text-gray-600">
                        Cabin Class
                      </label>
                      <select
                        value={cabinClass}
                        onChange={(e) => setCabinClass(e.target.value)}
                        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-bold text-[#102D52] outline-none focus:border-[#F28A32]"
                      >
                        <option>Economy</option>
                        <option>Premium Economy</option>
                        <option>Business</option>
                        <option>First Class</option>
                      </select>
                    </div>

                    <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#102D52]">
                      <input
                        type="checkbox"
                        checked={directFlights}
                        onChange={(e) => setDirectFlights(e.target.checked)}
                        className="h-4 w-4 accent-[#F28A32]"
                      />
                      Direct flights only
                    </label>
                  </div>
                </div>

                {/* SECOND ROW */}
                <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.4fr_1.2fr_72px]">
                  <SearchField icon={Plane} label="From">
                    <input
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                      placeholder="Departure city"
                      className="w-full bg-transparent text-sm font-semibold text-[#102D52] outline-none"
                    />
                  </SearchField>

                  <SearchField icon={MapPin} label="To">
                    <input
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      placeholder="Destination city"
                      className="w-full bg-transparent text-sm font-semibold text-[#102D52] outline-none"
                    />
                  </SearchField>

                  <SearchField icon={CalendarDays} label="Travel Dates">
                    <div className={`grid min-w-0 gap-2 ${tripType === "round-trip" ? "grid-cols-2" : "grid-cols-1"}`}>
                      <input
                        type="date"
                        min={today}
                        value={departureDate}
                        onChange={(e) => {
                          setDepartureDate(e.target.value);
                          if (returnDate && e.target.value >= returnDate) {
                            setReturnDate("");
                          }
                        }}
                        className="w-full min-w-0 bg-transparent text-xs  text-[#102D52] outline-none"
                      />

                      {tripType === "round-trip" && (
                        <input
                          type="date"
                          min={departureDate || today}
                          value={returnDate}
                          onChange={(e) => setReturnDate(e.target.value)}
                          className="w-full min-w-0 bg-transparent text-xs  text-[#102D52] outline-none"
                        />
                      )}
                    </div>
                  </SearchField>

                  {/* FLIGHT TRAVELERS */}
                  <div data-occupancy-picker className="relative flex min-h-[68px] items-center gap-3 rounded-xl border border-gray-200 px-3 py-3">
                    <Users size={23} className="shrink-0 text-[#102D52]" />
                    <button
                      type="button"
                      onClick={() => setFlightTravelersOpen(!flightTravelersOpen)}
                      className="flex min-w-0 flex-1 items-center justify-between gap-2 text-left"
                    >
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-gray-500">
                          Travelers
                        </span>
                        <span className="mt-1 block truncate text-sm  text-[#102D52]">
                          {adults + children} Travelers
                        </span>
                      </span>
                      <ChevronDown size={17} />
                    </button>

                    {flightTravelersOpen && (
                      <div className="absolute right-0 top-[calc(100%+10px)] z-50 w-[290px] rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl">
                        <CounterRow
                          title="Adults"
                          subtitle="Age 18 or above"
                          value={adults}
                          minimum={1}
                          onMinus={() => setAdults((v) => Math.max(1, v - 1))}
                          onPlus={() => setAdults((v) => v + 1)}
                        />
                        <CounterRow
                          title="Children"
                          subtitle="Age 0–17"
                          value={children}
                          onMinus={() => setChildren((v) => Math.max(0, v - 1))}
                          onPlus={() => setChildren((v) => v + 1)}
                        />
                        <button
                          type="button"
                          onClick={() => setFlightTravelersOpen(false)}
                          className="mt-3 w-full rounded-lg bg-[#102D52] py-2.5 text-sm font-bold text-white hover:bg-[#F28A32]"
                        >
                          Done
                        </button>
                      </div>
                    )}
                  </div>

                  <SearchButton />
                </div>
              </div>
            )}

            {isTrain && (
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_0.8fr_72px]">
                <SearchField icon={TrainFront} label="From station or city">
                  <input value={from} onChange={(event) => setFrom(event.target.value)} placeholder="Departure station" className="w-full bg-transparent text-sm font-semibold text-[#102D52] outline-none" />
                </SearchField>
                <SearchField icon={MapPin} label="To station or city">
                  <input value={to} onChange={(event) => setTo(event.target.value)} placeholder="Destination station" className="w-full bg-transparent text-sm font-semibold text-[#102D52] outline-none" />
                </SearchField>
                <SearchField icon={CalendarDays} label="Travel date">
                  <input type="date" min={today} value={departureDate} onChange={(event) => setDepartureDate(event.target.value)} className="w-full bg-transparent text-sm font-semibold text-[#102D52] outline-none" />
                </SearchField>
                <SearchField icon={Users} label="Class">
                  <select value={trainClass} onChange={(event) => setTrainClass(event.target.value)} className="w-full bg-transparent text-sm font-semibold text-[#102D52] outline-none">
                    <option>Sleeper</option>
                    <option>AC 3 Tier</option>
                    <option>AC 2 Tier</option>
                    <option>AC 1 Tier</option>
                  </select>
                </SearchField>
                <SearchButton />
              </div>
            )}

            {/* VILLA SEARCH */}
            {isVilla && (
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1.3fr_1.2fr_72px]">
                <SearchField icon={House} label="Villa Destination">
                  <input
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Where do you want to stay?"
                    className="w-full bg-transparent text-sm font-bold text-[#102D52] outline-none"
                  />
                </SearchField>

                <SearchField icon={MapPin} label="Country">
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full cursor-pointer bg-transparent text-sm font-bold text-[#102D52] outline-none"
                  >
                    <option>India</option>
                    <option>United Arab Emirates</option>
                    <option>Thailand</option>
                    <option>Singapore</option>
                    <option>Malaysia</option>
                    <option>Maldives</option>
                    <option>Indonesia</option>
                    <option>France</option>
                    <option>United Kingdom</option>
                    <option>United States</option>
                    <option>Other</option>
                  </select>
                </SearchField>

                <SearchField icon={CalendarDays} label="Check-in / Check-out">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      min={today}
                      value={checkIn}
                      onChange={(e) => {
                        setCheckIn(e.target.value);
                        if (checkOut && e.target.value >= checkOut) {
                          setCheckOut("");
                        }
                      }}
                      className="w-full min-w-0 bg-transparent text-xs text-[#102D52] outline-none"
                    />
                    <input
                      type="date"
                      min={checkIn || today}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full min-w-0 bg-transparent text-xs  text-[#102D52] outline-none"
                    />
                  </div>
                </SearchField>

                {/* VILLA GUESTS */}
                <div data-occupancy-picker className="relative flex min-h-[68px] items-center gap-3 rounded-xl border border-gray-200 px-3 py-3">
                  <Users size={23} className="shrink-0 text-[#102D52]" />
                  <button
                    type="button"
                    onClick={() => setOccupancyOpen(!occupancyOpen)}
                    className="flex min-w-0 flex-1 items-center justify-between gap-2 text-left"
                  >
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-gray-500">
                        Guests
                      </span>
                      <span className="mt-1 block truncate text-sm font-bold text-[#102D52]">
                        {adults} Adults · {children} Children
                      </span>
                    </span>
                    <ChevronDown size={17} />
                  </button>

                  {occupancyOpen && (
                    <div className="absolute right-0 top-[calc(100%+10px)] z-50 w-[290px] rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl">
                      <CounterRow
                        title="Adults"
                        subtitle="Age 18 or above"
                        value={adults}
                        minimum={1}
                        onMinus={() => setAdults((v) => Math.max(1, v - 1))}
                        onPlus={() => setAdults((v) => v + 1)}
                      />
                      <CounterRow
                        title="Children"
                        subtitle="Age 0–17"
                        value={children}
                        onMinus={() => setChildren((v) => Math.max(0, v - 1))}
                        onPlus={() => setChildren((v) => v + 1)}
                      />
                      <button
                        type="button"
                        onClick={() => setOccupancyOpen(false)}
                        className="mt-3 w-full rounded-lg bg-[#102D52] py-2.5 text-sm font-bold text-white hover:bg-[#F28A32]"
                      >
                        Done
                      </button>
                    </div>
                  )}
                </div>

                <SearchButton />
              </div>
            )}

{/* activities */}

{mode === "activities" && (
  <div className="grid grid-cols-1 gap-2 rounded-2xl bg-white p-3 shadow-xl md:grid-cols-[1.25fr_1fr_1fr_auto] md:items-end md:gap-3">

    {/* Destination */}
    <div className="min-w-0 rounded-xl border border-gray-200 px-3 py-2">
      <label className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gray-500">
        <MapPin size={14} className="text-[#F28A32]" />
        Destination
      </label>

      <input
        type="text"
        placeholder="Where do you want to explore?"
        value={activityDestination}
        onChange={(e) => setActivityDestination(e.target.value)}
        className="w-full bg-transparent text-sm  text-[#102D52] outline-none placeholder:font-normal placeholder:text-gray-400"
      />
    </div>

    {/* From Date */}
    <div className="min-w-0 rounded-xl border border-gray-200 px-3 py-2">
      <label className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gray-500">
        <CalendarDays size={14} className="text-[#F28A32]" />
        From Date
      </label>

      <input
        type="date"
        min={new Date().toISOString().split("T")[0]}
        value={activityFromDate}
        onChange={(e) => {
          setActivityFromDate(e.target.value);
          if (activityToDate && activityToDate <= e.target.value) {
            setActivityToDate("");
          }
        }}
        className="w-full min-w-0 bg-transparent text-sm  text-[#102D52] outline-none"
      />
    </div>

    {/* To Date */}
    <div className="min-w-0 rounded-xl border border-gray-200 px-3 py-2">
      <label className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gray-500">
        <CalendarDays size={14} className="text-[#F28A32]" />
        To Date
      </label>

      <input
        type="date"
        min={activityFromDate || new Date().toISOString().split("T")[0]}
        value={activityToDate}
        onChange={(e) => setActivityToDate(e.target.value)}
        className="w-full min-w-0 bg-transparent text-sm  text-[#102D52] outline-none"
      />
    </div>

    {/* Search Button */}
    <button
      type="button"
      onClick={handleActivitySearch}
      className="flex min-h-[55px] items-center justify-center gap-2 rounded-xl bg-[#F28A32] px-5 py-2 text-sm font-extrabold text-white shadow-md transition hover:bg-[#df7520] hover:shadow-lg"
    >
      <Search size={17} />
      Search
    </button>

  </div>
)}



{mode === "transfers" && (
  <div className="rounded-2xl bg-white p-2 shadow-xl">

    <div className="grid grid-cols-1 items-end gap-2 lg:grid-cols-[1.25fr_40px_1.25fr_1.2fr_1.2fr_0.8fr_auto]">

      {/* Pick-up Location */}
      <div className="min-w-0 rounded-lg border border-gray-200 px-2.5 py-2">
        <label className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase text-gray-500">
          <MapPin size={13} className="text-[#F28A32]" />
          Pick-up Location
        </label>

        <input
          type="text"
          placeholder="Enter pickup location"
          value={pickupLocation}
          onChange={(e) => setPickupLocation(e.target.value)}
          className="w-full min-w-0 bg-transparent text-xs  text-[#102D52] outline-none"
        />
      </div>

      {/* Swap Locations */}
      <button
        type="button"
        onClick={handleSwapLocations}
        title="Swap locations"
        className="mx-auto flex h-9 w-9 items-center justify-center rounded-full border border-orange-200 bg-orange-50 text-[#F28A32] transition hover:bg-[#F28A32] hover:text-white"
      >
        <ArrowRightLeft size={17} />
      </button>

      {/* Destination */}
      <div className="min-w-0 rounded-lg border border-gray-200 px-2.5 py-2">
        <label className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase text-gray-500">
          <MapPin size={13} className="text-[#F28A32]" />
          Destination
        </label>

        <input
          type="text"
          placeholder="Enter destination"
          value={transferDestination}
          onChange={(e) => setTransferDestination(e.target.value)}
          className="w-full min-w-0 bg-transparent text-xs text-[#102D52] outline-none"
        />
      </div>

      {/* Pickup Date and Time */}
      <div className="min-w-0 rounded-lg border border-gray-200 px-2.5 py-2">
        <label className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase text-gray-500">
          <CalendarDays size={13} className="text-[#F28A32]" />
          Pick-up Date & Time
        </label>

        <div className="flex min-w-0 gap-1">
          <input
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={pickupDate}
            onChange={(e) => {
              setPickupDate(e.target.value);
              if (returnDates && returnDates < e.target.value) {
                setReturnDates("");
                setReturnTime("");
              }
            }}
            className="w-1/2 min-w-0 bg-transparent text-[11px] font-semibold text-[#102D52] outline-none"
          />

          <input
            type="time"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
            className="w-1/2 min-w-0 bg-transparent text-[11px] font-semibold text-[#102D52] outline-none"
          />
        </div>
      </div>

      {/* Return Date and Time */}
      <div className="min-w-0 rounded-lg border border-gray-200 px-2.5 py-2">
        <label className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase text-gray-500">
          <CalendarDays size={13} className="text-[#F28A32]" />
          Return Date & Time
        </label>

        <div className="flex min-w-0 gap-1">
      <input
  type="date"
  min={pickupDate || new Date().toISOString().split("T")[0]}
  value={returnDates}
  onChange={(e) => setReturnDates(e.target.value)}
  className="w-1/2 min-w-0 bg-transparent text-[11px] font-semibold text-[#102D52] outline-none"
/>
          <input
            type="time"
            value={returnTime}
            onChange={(e) => setReturnTime(e.target.value)}
            className="w-1/2 min-w-0 bg-transparent text-[11px] font-semibold text-[#102D52] outline-none"
          />
        </div>
      </div>

      {/* People Counter */}
      <div className="min-w-0 rounded-lg border border-gray-200 px-2.5 py-2">
        <label className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase text-gray-500">
          <Users size={13} className="text-[#F28A32]" />
          People
        </label>

        <div className="flex items-center justify-between gap-1">
          <button
            type="button"
            disabled={transferPeople <= 1}
            onClick={() => setTransferPeople((prev) => Math.max(1, prev - 1))}
            className="flex h-6 w-6 items-center justify-center rounded-md bg-gray-100 text-[#102D52] disabled:opacity-40"
          >
            <Minus size={13} />
          </button>

          <span className="text-sm font-extrabold text-[#102D52]">
            {transferPeople}
          </span>

          <button
            type="button"
            onClick={() => setTransferPeople((prev) => Math.min(20, prev + 1))}
            disabled={transferPeople >= 20}
            className="flex h-6 w-6 items-center justify-center rounded-md bg-gray-100 text-[#102D52] disabled:opacity-40"
          >
            <Plus size={13} />
          </button>
        </div>
      </div>

      {/* Search Button */}
      <button
        type="button"
        onClick={handleTransferSearch}
        className="flex min-h-[57px] items-center justify-center gap-1.5 rounded-xl bg-[#F28A32] px-4 text-xs cursor-pointer
         font-bold text-white shadow-md transition hover:bg-[#df7520]"
      >
        <Search size={16} />
        Search
      </button>

    </div>
  </div>
)}

            {/* FLIGHT + HOTEL SEARCH */}
            {isFlightHotel && (
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-[1fr_1.1fr_1.4fr_1.3fr_72px]">
                <SearchField icon={Plane} label="Departure">
                  <input
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    placeholder="Departure city"
                    className="w-full bg-transparent text-sm font-bold text-[#102D52] outline-none"
                  />
                </SearchField>

                <SearchField icon={Hotel} label="Destination / Hotel">
                  <input
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="City or hotel name"
                    className="w-full bg-transparent text-sm font-bold text-[#102D52] outline-none"
                  />
                </SearchField>

                <SearchField icon={CalendarDays} label="Travel Dates">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      min={today}
                      value={departureDate}
                      onChange={(e) => {
                        setDepartureDate(e.target.value);
                        if (returnDate && e.target.value >= returnDate) {
                          setReturnDate("");
                        }
                      }}
                      className="w-full min-w-0 bg-transparent text-xs font-bold text-[#102D52] outline-none"
                    />
                    <input
                      type="date"
                      min={departureDate || today}
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full min-w-0 bg-transparent text-xs font-bold text-[#102D52] outline-none"
                    />
                  </div>
                </SearchField>

                {/* COMBINED TRAVELERS / ROOMS / CLASS */}
                <div data-occupancy-picker className="relative flex min-h-[68px] items-center gap-3 rounded-xl border border-gray-200 px-3 py-3">
                  <Luggage size={23} className="shrink-0 text-[#102D52]" />
                  <button
                    type="button"
                    onClick={() => setFlightHotelOpen(!flightHotelOpen)}
                    className="flex min-w-0 flex-1 items-center justify-between gap-2 text-left"
                  >
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-gray-500">
                        Travelers & Rooms
                      </span>
                      <span className="mt-1 block truncate text-sm font-bold text-[#102D52]">
                        {adults + children} Guests · {rooms} Rooms
                      </span>
                    </span>
                    <ChevronDown size={17} />
                  </button>

                  {flightHotelOpen && (
                    <div className="absolute right-0 top-[calc(100%+10px)] z-50 w-[310px] rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl">
                      <CounterRow
                        title="Adults"
                        subtitle="Age 18 or above"
                        value={adults}
                        minimum={1}
                        onMinus={() => setAdults((v) => Math.max(1, v - 1))}
                        onPlus={() => setAdults((v) => v + 1)}
                      />
                      <CounterRow
                        title="Children"
                        subtitle="Age 0–17"
                        value={children}
                        onMinus={() => setChildren((v) => Math.max(0, v - 1))}
                        onPlus={() => setChildren((v) => v + 1)}
                      />
                      <CounterRow
                        title="Rooms"
                        subtitle="Number of hotel rooms"
                        value={rooms}
                        minimum={1}
                        onMinus={() => setRooms((v) => Math.max(1, v - 1))}
                        onPlus={() => setRooms((v) => v + 1)}
                      />

                      <div className="border-t border-gray-100 py-3">
                        <label className="mb-2 block text-sm font-bold text-[#102D52]">
                          Flight Class
                        </label>
                        <select
                          value={cabinClass}
                          onChange={(e) => setCabinClass(e.target.value)}
                          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm font-semibold text-[#102D52] outline-none focus:border-[#F28A32]"
                        >
                          <option>Economy</option>
                          <option>Premium Economy</option>
                          <option>Business</option>
                          <option>First Class</option>
                        </select>
                      </div>

                      <button
                        type="button"
                        onClick={() => setFlightHotelOpen(false)}
                        className="mt-2 w-full rounded-lg bg-[#102D52] py-2.5 text-sm font-bold text-white hover:bg-[#F28A32]"
                      >
                        Done
                      </button>
                    </div>
                  )}
                </div>

                <SearchButton />
              </div>
            )}

            {/* HOTEL SEARCH */}
            {isStay && (
              <>
                <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-[1fr_1.2fr_1.3fr_1.2fr_72px]">
                  <SearchField icon={MapPin} label="Select Country">
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full cursor-pointer bg-transparent text-sm font-bold text-[#102D52] outline-none"
                    >
                      <option>India</option>
                      <option>United Arab Emirates</option>
                      <option>Thailand</option>
                      <option>Singapore</option>
                      <option>Malaysia</option>
                      <option>Maldives</option>
                      <option>Indonesia</option>
                      <option>France</option>
                      <option>United Kingdom</option>
                      <option>United States</option>
                      <option>Other</option>
                    </select>
                  </SearchField>

                  <SearchField icon={BedDouble} label="Destination">
                    <input
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="Where are you going?"
                      className="w-full bg-transparent text-sm font-bold text-[#102D52] outline-none placeholder:font-medium placeholder:text-gray-400"
                    />
                  </SearchField>

                  <SearchField icon={CalendarDays} label="Check-in / Check-out">
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="date"
                        min={today}
                        value={checkIn}
                        onChange={(e) => {
                          setCheckIn(e.target.value);
                          if (checkOut && e.target.value >= checkOut) {
                            setCheckOut("");
                          }
                        }}
                        className="w-full min-w-0 bg-transparent text-xs  text-[#102D52] outline-none sm:text-sm"
                      />
                      <input
                        type="date"
                        min={checkIn || today}
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full min-w-0 bg-transparent text-xs text-[#102D52] outline-none sm:text-sm"
                      />
                    </div>
                  </SearchField>

                  {/* HOTEL OCCUPANCY */}
                  <div data-occupancy-picker className="relative flex min-h-[68px] items-center gap-3 rounded-xl border border-gray-200 px-3 py-3">
                    <Users size={23} className="shrink-0 text-[#102D52]" />
                    <button
                      type="button"
                      onClick={() => setOccupancyOpen(!occupancyOpen)}
                      className="flex min-w-0 flex-1 items-center justify-between gap-2 text-left"
                    >
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-gray-500">
                          Guests & Rooms
                        </span>
                        <span className="mt-1 block truncate text-sm text-[#102D52]">
                          {adults} Adults · {children} Children · {rooms} Rooms
                        </span>
                      </span>
                      <ChevronDown size={17} />
                    </button>

                    {occupancyOpen && (
                      <div className="absolute right-0 top-[calc(100%+10px)] z-50 w-[290px] rounded-2xl border border-gray-200 bg-white p-4 text-[#102D52] shadow-2xl">
                        <CounterRow
                          title="Adults"
                          subtitle="Age 18 or above"
                          value={adults}
                          minimum={1}
                          onMinus={() => setAdults((v) => Math.max(1, v - 1))}
                          onPlus={() => setAdults((v) => v + 1)}
                        />
                        <CounterRow
                          title="Children"
                          subtitle="Age 0–17"
                          value={children}
                          onMinus={() => setChildren((v) => Math.max(0, v - 1))}
                          onPlus={() => setChildren((v) => v + 1)}
                        />
                        <CounterRow
                          title="Rooms"
                          subtitle="Number of rooms"
                          value={rooms}
                          minimum={1}
                          onMinus={() => setRooms((v) => Math.max(1, v - 1))}
                          onPlus={() => setRooms((v) => v + 1)}
                        />
                        <button
                          type="button"
                          onClick={() => setOccupancyOpen(false)}
                          className="mt-3 w-full rounded-lg bg-[#102D52] py-2.5 text-sm font-bold text-white hover:bg-[#F28A32]"
                        >
                          Done
                        </button>
                      </div>
                    )}
                  </div>

                  <SearchButton />
                </div>

                {/* <label className="mt-4 inline-flex cursor-pointer items-center gap-3 px-2 text-sm font-medium text-[#102D52]">
                  <input
                    type="checkbox"
                    checked={travelForWork}
                    onChange={(e) => setTravelForWork(e.target.checked)}
                    className="h-4 w-4 accent-[#F28A32]"
                  />
                  I'm traveling for work
                </label> */}
              </>
              
            )}

            {/* OTHER NAVIGATION MODES */}
            {!isFlight && !isTrain && !isVilla && !isFlightHotel && !isStay && (
              <div className="flex flex-col items-center justify-center gap-3 py-4 text-center">
                <p className="font-bold text-[#102D52]">
                  {headingByMode[mode] || "Explore VNEX Holidays"}
                </p>
                <p className="text-sm text-gray-500">
                  This search option will be available soon.
                </p>
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="rounded-lg bg-[#102D52] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#F28A32]"
                >
                  Back to hotel search
                </button>
              </div>
            )}
          </div>
        </form>
      </div>

      <div className="h-8 sm:h-10" />
    </section>
  );
};

export default Hero;
