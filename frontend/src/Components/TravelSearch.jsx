
import React, { useState } from "react";
import {
  Hotel,
  House,
  Package,
  TrainFront,
  Plane,
  MapPin,
  CalendarDays,
  Users,
  Search,
  ChevronDown,
  Plus,
  Minus,
  SlidersHorizontal,
  ArrowRight,
} from "lucide-react";

const services = [
  { id: "hotels", label: "Hotels", icon: Hotel },
  { id: "villa", label: "Villa", icon: House },
  { id: "packages", label: "Holiday Packages", icon: Package },
  { id: "trains", label: "Trains", icon: TrainFront },
  { id: "flights", label: "Flights", icon: Plane },
];

const citySuggestions = ["Agra", "Ahmedabad", "Amritsar", "Bengaluru", "Chennai", "Delhi", "Goa", "Hyderabad", "Jaipur", "Kochi", "Kolkata", "Manali", "Mumbai", "Mysuru", "Pune", "Shimla", "Srinagar", "Udaipur", "Varanasi"];

const CityInput = ({ value, onChange, placeholder, required = false, className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const matches = citySuggestions.filter((city) =>
    city.toLowerCase().includes(value.trim().toLowerCase())
  );

  return (
    <div className="relative">
      <input
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={() => setIsOpen(true)}
        onBlur={() => window.setTimeout(() => setIsOpen(false), 120)}
        placeholder={placeholder}
        className={className}
        autoComplete="off"
      />
      {isOpen && matches.length > 0 && (
        <ul className="absolute left-0 right-0 top-full z-[60] mt-2 max-h-52 overflow-auto rounded-xl border border-gray-200 bg-white p-1 shadow-xl">
          {matches.map((city) => (
            <li key={city}>
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  onChange(city);
                  setIsOpen(false);
                }}
                className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-[#102D52]"
              >
                {city}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const countrySuggestions = ["Australia", "Canada", "France", "Germany", "India", "Indonesia", "Italy", "Japan", "Malaysia", "Maldives", "Nepal", "Singapore", "Sri Lanka", "Thailand", "United Arab Emirates", "United Kingdom", "United States"];

const CountryInput = ({ value, onChange, placeholder, required = false, className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const matches = countrySuggestions.filter((country) =>
    country.toLowerCase().includes(value.trim().toLowerCase())
  );

  return (
    <div className="relative">
      <input
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={() => setIsOpen(true)}
        onBlur={() => window.setTimeout(() => setIsOpen(false), 120)}
        placeholder={placeholder}
        className={className}
        autoComplete="off"
      />
      {isOpen && matches.length > 0 && (
        <ul className="absolute left-0 right-0 top-full z-[60] mt-2 max-h-52 overflow-auto rounded-xl border border-gray-200 bg-white p-1 shadow-xl">
          {matches.map((country) => (
            <li key={country}>
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => { onChange(country); setIsOpen(false); }}
                className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-[#102D52]"
              >
                {country}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
const initialGuests = {
  rooms: 1,
  adults: 2,
  children: 0,
};

const today = new Date().toISOString().split("T")[0];

const tomorrowDate = new Date();
tomorrowDate.setDate(tomorrowDate.getDate() + 1);
const tomorrow = tomorrowDate.toISOString().split("T")[0];

const TravelSearch = () => {
  const [activeTab, setActiveTab] = useState("hotels");

  const [destination, setDestination] = useState("");
  const [country, setCountry] = useState("");
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);

  const [departure, setDeparture] = useState(today);
  const [returnDate, setReturnDate] = useState("");

  const [tripType, setTripType] = useState("oneway");

  const [guests, setGuests] = useState(initialGuests);
  const [guestOpen, setGuestOpen] = useState(false);

  const [priceRange, setPriceRange] = useState("Any Price");
  const [priceOpen, setPriceOpen] = useState(false);

  const [journeyClass, setJourneyClass] = useState("Economy");

  const [loading, setLoading] = useState(false);

  const updateGuest = (field, amount) => {
    setGuests((previous) => ({
      ...previous,
      [field]: Math.max(
        field === "children" ? 0 : 1,
        previous[field] + amount
      ),
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams({
      service: activeTab,
      destination,
      country,
      from: fromCity,
      to: toCity,
      checkIn,
      checkOut,
      departure,
      returnDate,
      tripType,
      rooms: guests.rooms,
      adults: guests.adults,
      children: guests.children,
      priceRange,
      journeyClass,
    });

    window.location.href = `/search?${params.toString()}`;
  };

  const isStay = activeTab === "hotels" || activeTab === "villa";
  const isTransport = ["trains", "flights"].includes(activeTab);

  const changeTab = (tab) => {
    setActiveTab(tab);
    setGuestOpen(false);
    setPriceOpen(false);
  };

  const Field = ({ icon: Icon, label, children, className = "" }) => (
    <div className={`relative flex min-w-0 flex-col gap-2 rounded-xl border border-blue-100 bg-white/90 px-4 py-3 shadow-sm ${className}`}>
      <label className="flex items-center gap-2 text-xs font-bold text-[#102D52] uppercase tracking-wide">
        <Icon size={16} className="text-[#F28A32]" />
        {label}
      </label>
      {children}
    </div>
  );

  const inputClass =
    "w-full min-w-0 rounded-lg border border-blue-100 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-gray-700 outline-none placeholder:text-gray-500 focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100";

  return (
    <section className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6">

      <div className="bg-white/70 rounded-3xl shadow-2xl shadow-black/20 border border-white/70 overflow-visible">

        {/* SERVICE TABS */}
     <div className="flex items-center justify-center gap-2  rounded-2xl px-3 sm:px-5 pt-4 border-b border-gray-100 overflow-x-auto">

  {services.map((service) => {
    const Icon = service.icon;
    const selected = activeTab === service.id;

    return (
      <button
        key={service.id}
        type="button"
        onClick={() => changeTab(service.id)}
        className={`relative flex shrink-0 items-center gap-2 px-4 py-4 text-sm font-bold cursor-pointer transition-all duration-300 ${
          selected
            ? "text-[#F28A32]"
            : "text-blue-700 hover:text-[#102D52]"
        }`}
      >
        <Icon size={19} />
        <span>{service.label}</span>

        {selected && (
          <span className="absolute bottom-0 left-3 right-3 h-[3px] rounded-full bg-[#F28A32]" />
        )}
      </button>
    );
  })}

</div>
        {/* SEARCH FORM */}
        <form onSubmit={handleSearch} className="p-4 sm:p-6">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">

            {/* HOTEL AND VILLA */}
            {isStay && (
              <>

                 <Field icon={MapPin} label="Country">
                  <CountryInput required value={country} onChange={setCountry} placeholder="Choose a country" className={inputClass} />
                </Field>
                <Field icon={MapPin} label="City / Destination" className="lg:col-span-1 border border-gray-100 rounded">
                  <CityInput
                    required
                    value={destination}
                    onChange={setDestination}
                    placeholder="Where are you going?"
                    className={inputClass}
                  />
                </Field>
             
<Field icon={CalendarDays} label="Check-In" className="border border-gray-100 rounded">
                  <input
                    required
                    type="date"
                    min={today}
                    value={checkIn}
                
                    onChange={(e) => {
                      setCheckIn(e.target.value);
                      if (checkOut <= e.target.value) {
                        const next = new Date(e.target.value);
                        next.setDate(next.getDate() + 1);
                        setCheckOut(next.toISOString().split("T")[0]);
                      }
                    }}
                    className={inputClass}
                  />
                </Field>

                <Field icon={CalendarDays} label="Check-Out" className="border border-gray-100 rounded">
                  <input
                    required
                    type="date"
                    min={checkIn}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className={inputClass}
                  />
                </Field>

                {/* GUEST SELECTOR */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setGuestOpen(!guestOpen)}
                    className="w-full text-left flex flex-col gap-2 px-4 py-3 rounded-xl border border-gray-200 hover:border-orange-400 transition"
                  >
                    <span className="flex items-center gap-2 text-xs font-bold text-[#102D52] uppercase">
                      <Users size={16} className="text-orange-500" />
                      Rooms & Guests
                    </span>

                    <span className="text-sm font-semibold text-gray-700">
                      {guests.rooms} Room, {guests.adults} Adults, {guests.children} Children
                    </span>
                  </button>

                  {guestOpen && (
                    <div className="absolute top-full right-0 mt-3 w-[290px] max-w-[calc(100vw-40px)] bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 z-50">

                      {[
                        ["rooms", "Rooms", "Number of rooms"],
                        ["adults", "Adults", "Age 13 or above"],
                        ["children", "Children", "Age 0–12"],
                      ].map(([key, title, description]) => (
                        <div key={key} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0">

                          <div>
                            <p className="text-sm font-bold text-[#102D52]">
                              {title}
                            </p>
                            <p className="text-xs text-gray-400">
                              {description}
                            </p>
                          </div>

                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => updateGuest(key, -1)}
                              disabled={
                                guests[key] <= (key === "children" ? 0 : 1)
                              }
                              className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[#102D52] disabled:opacity-30"
                            >
                              <Minus size={14} />
                            </button>

                            <span className="w-5 text-center font-bold text-sm">
                              {guests[key]}
                            </span>

                            <button
                              type="button"
                              onClick={() => updateGuest(key, 1)}
                              className="w-8 h-8 rounded-full bg-[#102D52] text-white flex items-center justify-center"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() => setGuestOpen(false)}
                        className="w-full mt-4 bg-[#F28A32] text-white py-3 rounded-xl font-bold text-sm"
                      >
                        Apply Guests
                      </button>

                    </div>
                  )}
                </div>
              </>
            )}

            {/* HOLIDAY PACKAGES */}
            {activeTab === "packages" && (
              <>
                <Field icon={MapPin} label="Destination">
                  <CityInput
                    required
                    value={destination}
                    onChange={setDestination}
                    placeholder="Where do you want to explore?"
                    className={inputClass}
                  />
                </Field>
                <Field icon={MapPin} label="Country">
                  <CountryInput required value={country} onChange={setCountry} placeholder="Choose a country" className={inputClass} />
                </Field>
<Field icon={CalendarDays} label="Departure Date">
                  <input
                    type="date"
                    min={today}
                    value={departure}
                    onChange={(e) => setDeparture(e.target.value)}
                    className={inputClass}
                  />
                </Field>

                <Field icon={CalendarDays} label="Return Date">
                  <input
                    type="date"
                    min={departure}
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className={inputClass}
                  />
                </Field>

                <Field icon={Users} label="Travelers">
                  <select
                    value={guests.adults}
                    onChange={(e) => setGuests({ ...guests, adults: Number(e.target.value) })}
                    className={inputClass}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>{n} Travelers</option>
                    ))}
                  </select>
                </Field>
              </>
            )}

            {/* TRAINS, BUSES, CABS, FLIGHTS */}
            {isTransport && (
              <>
                <Field icon={MapPin} label="From City">
                  <CityInput
                    required
                    value={fromCity}
                    onChange={setFromCity}
                    placeholder="Enter starting city"
                    className={inputClass}
                  />
                </Field>

                <Field icon={MapPin} label="To City">
                  <CityInput
                    required
                    value={toCity}
                    onChange={setToCity}
                    placeholder="Enter destination city"
                    className={inputClass}
                  />
                </Field>
                <Field icon={MapPin} label="Country">
                  <CountryInput required value={country} onChange={setCountry} placeholder="Choose a country" className={inputClass} />
                </Field>
<Field icon={CalendarDays} label="Departure Date">
                  <input
                    required
                    type="date"
                    min={today}
                    value={departure}
                    onChange={(e) => setDeparture(e.target.value)}
                    className={inputClass}
                  />
                </Field>

                {activeTab === "flights" && (
                  <Field icon={CalendarDays} label="Return Date">
                    <input
                      type="date"
                      min={departure}
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className={inputClass}
                    />
                  </Field>
                )}

                {activeTab === "trains" && (
                  <Field icon={Users} label="Class">
                    <select value={journeyClass} onChange={(e) => setJourneyClass(e.target.value)} className={inputClass}>
                      <option>All Classes</option>
                      <option>AC First Class</option>
                      <option>AC 2 Tier</option>
                      <option>AC 3 Tier</option>
                      <option>Sleeper</option>
                      <option>Second Sitting</option>
                    </select>
                  </Field>
                )}

                {activeTab === "flights" && (
                  <Field icon={Users} label="Travel Class">
                    <select value={journeyClass} onChange={(e) => setJourneyClass(e.target.value)} className={inputClass}>
                      <option>Economy</option>
                      <option>Premium Economy</option>
                      <option>Business</option>
                      <option>First Class</option>
                    </select>
                  </Field>
                )}
              </>
            )}

          </div>

          {/* BOTTOM FILTERS */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-5 pt-5 border-t border-gray-100">

            {/* PRICE PER NIGHT - HOTEL/VILLA */}
            {isStay ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setPriceOpen(!priceOpen)}
                  className="flex items-center gap-2 border border-gray-200 hover:border-orange-400 px-4 py-3 rounded-xl text-sm font-semibold text-[#102D52]"
                >
                  <SlidersHorizontal size={17} className="text-orange-500" />
                  Price / Night: {priceRange}
                  <ChevronDown size={15} />
                </button>

                {priceOpen && (
                  <div className="absolute bottom-full left-0 mb-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 p-4 z-50">
                    <p className="font-bold text-sm text-[#102D52] mb-3">
                      Select price per night
                    </p>

                    {[
                      "Any Price",
                      "Under ₹2,000",
                      "₹2,000 – ₹5,000",
                      "₹5,000 – ₹10,000",
                      "₹10,000 – ₹20,000",
                      "Above ₹20,000",
                    ].map((price) => (
                      <button
                        key={price}
                        type="button"
                        onClick={() => {
                          setPriceRange(price);
                          setPriceOpen(false);
                        }}
                        className={`block w-full text-left px-3 py-2 rounded-lg text-sm ${
                          priceRange === price
                            ? "bg-orange-50 text-orange-600 font-bold"
                            : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {price}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                Find the best {services.find((s) => s.id === activeTab)?.label.toLowerCase()} options for your journey.
              </p>
            )}

            {/* SEARCH BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto group flex items-center justify-center gap-3 px-9 py-4 rounded-xl bg-gradient-to-r from-[#102D52] to-[#1D4778] hover:from-[#F28A32] hover:to-[#FF9E4D] text-white text-sm font-extrabold shadow-lg shadow-blue-950/15 hover:shadow-orange-300/40 hover:-translate-y-1 transition-all duration-300"
            >
              <Search size={20} />
              Search {services.find((s) => s.id === activeTab)?.label}
              <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
            </button>

          </div>

        </form>
      </div>
    </section>
  );
};

export default TravelSearch;
