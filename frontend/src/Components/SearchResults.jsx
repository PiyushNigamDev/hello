import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, ArrowRight, CalendarDays, MapPin, Search, TrainFront } from "lucide-react";

const API = "http://localhost:5000/api";
const text = (value) => String(value || "").trim().toLowerCase();
const matches = (value, query) => !query || text(value).includes(text(query));

export default function SearchResults({ initialType = "stay" }) {
  const sliderRef = useRef(null);
  const [searchParams] = useSearchParams();
  const searchKey = searchParams.toString();
  const params = useMemo(() => new URLSearchParams(searchKey), [searchKey]);
  const type = params.get("type") || params.get("service") || initialType;
  const destination = params.get("destination") || params.get("hotel") || "";
  const from = params.get("from") || "";
  const to = params.get("to") || "";
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const getData = async () => {
      setLoading(true);
      setError("");
      try {
        let data = [];
        if (["all", "stay", "hotel", "property", "villa", "flight-hotel"].includes(type)) {
          const response = await axios.get(`${API}/hotel`);
          const hotels = response.data.data || [];
          const category = params.get("category") || params.get("propertyType") || "";
          const propertyType = type === "villa" ? "villa" : category;
          data = hotels
            .filter((item) => matches(`${item.name} ${item.city} ${item.location} ${item.state}`, destination || to))
            .filter((item) => !propertyType || propertyType === "hotel" && text(item.type) === "hotel" || matches(item.type, propertyType))
            .map((item) => ({ ...item, resultType: "hotel" }));
        }
        if (["all", "flight", "flight-hotel"].includes(type)) {
          const response = await axios.get(`${API}/flights`);
          const flights = response.data.data || [];
          const flightResults = flights
            .filter((item) => matches(item.fromCity, from) && matches(item.toCity, to || destination))
            .map((item) => ({ ...item, resultType: "flight" }));
          data = type === "flight-hotel" || type === "all" ? [...data, ...flightResults] : flightResults;
          if (type === "all") {
            const hotelResults = data.filter((item) => item.resultType === "hotel");
            const combinations = hotelResults.flatMap((hotel) =>
              flightResults
                .filter((flight) => matches(flight.toCity, hotel.city))
                .map((flight) => ({
                  _id: `${flight._id}-${hotel._id}`,
                  resultType: "flight-hotel",
                  flight,
                  hotel,
                  destination: hotel.city,
                  price: Number(flight.price || 0) + Number(hotel.price || 0),
                }))
            );
            data = [...data, ...combinations];
          }
        }
        if (["all", "train"].includes(type)) {
          const response = await axios.get(`${API}/trains`, { params: { limit: 20 } });
          const trains = (response.data.data || [])
            .filter((item) => matches(item.fromStation, from) && matches(item.toStation, to))
            .map((item) => ({ ...item, resultType: "train" }));
          data = type === "all" ? [...data, ...trains] : trains;
        }
        if (["all", "activities"].includes(type)) {
          const response = await axios.get(`${API}/activities`, { params: { limit: 20, search: destination } });
          const activities = (response.data.data || [])
            .filter((item) => item.status !== "Inactive" && matches(`${item.destination} ${item.location} ${item.activityName}`, destination))
            .map((item) => ({ ...item, resultType: "activity" }));
          data = type === "all" ? [...data, ...activities] : activities;
        }
        if (type === "all") {
          const response = await axios.get(`${API}/holidaypackage`);
          const packages = response.data.data || [];
          data = [...data, ...packages
            .filter((item) => matches(`${item.packageName} ${item.destination} ${item.city} ${item.state}`, destination))
            .map((item) => ({ ...item, resultType: "package" }))];
        }
        if (active) setResults(data);
      } catch (requestError) {
        if (active) setError(requestError.response?.data?.message || "Could not load travel options. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    };
    getData();
    return () => { active = false; };
  }, [searchKey, type, destination, from, to, params]);

  const title = ({ all: "Available travel options", stay: "Hotels", hotel: "Hotels", property: params.get("propertyType") || "Hotels", villa: "Villas", flight: "Flights", "flight-hotel": "Flights and stays", activities: "Activities", train: "Trains", transfers: "Airport transfers" })[type] || "Travel options";
  const details = [destination && `Destination: ${destination}`, from && `From: ${from}`, to && `To: ${to}`, (params.get("checkIn") || params.get("departureDate")) && `Departure: ${params.get("checkIn") || params.get("departureDate")}`, params.get("returnDate") && `Return: ${params.get("returnDate")}`].filter(Boolean);

  const cardLink = (item) => {
    if (item.resultType === "hotel") return `/hotel-details?id=${encodeURIComponent(item._id)}`;
    if (item.resultType === "flight-hotel") return `/search?${new URLSearchParams({ type: "flight-hotel", flightId: item.flight._id, hotelId: item.hotel._id }).toString()}`;
    return `/search?${new URLSearchParams({ ...Object.fromEntries(params.entries()), selected: item._id || item.flightID || item.trainID || item.activityID || "" }).toString()}`;
  };
  const cardName = (item) => item.resultType === "hotel" ? item.name : item.resultType === "flight" ? `${item.airlineName} ${item.flightNumber}` : item.resultType === "train" ? item.trainName : item.resultType === "activity" ? item.activityName : item.resultType === "package" ? item.packageName : `${item.flight.airlineName} + ${item.hotel.name}`;
  const cardLocation = (item) => item.resultType === "hotel" ? [item.city, item.state].filter(Boolean).join(", ") : item.resultType === "flight" ? `${item.fromCity} (${item.fromAirportCode}) to ${item.toCity} (${item.toAirportCode})` : item.resultType === "train" ? `${item.fromStation} to ${item.toStation}` : `${item.destination || item.city || ""}${item.location ? ` · ${item.location}` : ""}`;
  const cardPrice = (item) => item.resultType === "hotel" || item.resultType === "flight" || item.resultType === "activity" || item.resultType === "flight-hotel" ? item.price : item.resultType === "package" ? item.pricePerPerson : null;
  const imageUrl = (item) => {
    if (item.resultType === "flight-hotel") return item.hotel.image?.data ? `${API}/hotel/${item.hotel._id}/image` : item.hotel.galleryImages?.[0] || "";
    if (item.resultType === "hotel" && item.image?.data) return `${API}/hotel/${item._id}/image`;
    if (item.resultType === "flight" && item.airlineLogo?.data) return `data:${item.airlineLogo.contentType || "image/png"};base64,${item.airlineLogo.data}`;
    if (item.resultType === "package" && item.mainImage?.data) {
      const bytes = Array.isArray(item.mainImage.data) ? item.mainImage.data : [];
      if (bytes.length) {
        let binary = "";
        for (let offset = 0; offset < bytes.length; offset += 0x8000) {
          binary += String.fromCharCode(...bytes.slice(offset, offset + 0x8000));
        }
        return `data:${item.mainImage.contentType || "image/jpeg"};base64,${btoa(binary)}`;
      }
    }
    return item.images?.[0] || item.image || "";
  };

  return (
    <main className="min-h-screen bg-white px-4 py-8 sm:px-8 sm:py-8">
      <section className="mx-auto max-w-[1200px]">
        <div className="mb-6 rounded-2xl bg-[#102D52] p-5 text-white shadow-lg sm:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-300">VNEX Holidays · Search results</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black sm:text-3xl">{title}</h1>
              <p className="mt-2 text-sm text-blue-100">{details.length ? details.join(" · ") : "Explore available options"}</p>
            </div>
            <div className="flex items-center gap-2">
              {type === "all" && <>
                <button type="button" onClick={() => sliderRef.current?.scrollBy({ left: -320, behavior: "smooth" })} aria-label="Previous travel options" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/10 transition hover:bg-white/20"><ArrowLeft size={18} /></button>
                <button type="button" onClick={() => sliderRef.current?.scrollBy({ left: 320, behavior: "smooth" })} aria-label="Next travel options" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/10 transition hover:bg-white/20"><ArrowRight size={18} /></button>
              </>}
              <Link to={`/?mode=${type === "property" ? "stay" : type}`} className="inline-flex items-center gap-2 rounded-lg bg-[#F28A32] px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-600"><Search size={16} /> Change search</Link>
            </div>
          </div>
        </div>
        {loading ? <div className="rounded-2xl bg-white p-12 text-center font-semibold text-[#102D52] shadow-sm">Loading available options…</div> : error ? <div role="alert" className="rounded-2xl border border-red-200 bg-white p-8 text-center text-red-600">{error}</div> : type === "transfers" ? <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">No transfer inventory is connected yet.</div> : results.length === 0 ? <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"><h2 className="font-bold text-[#102D52]">No {title.toLowerCase()} found</h2><p className="mt-2 text-sm text-slate-500">Try changing your destination or search details.</p></div> : <div ref={type === "all" ? sliderRef : null} className={`${type === "all" ? "flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-hidden scroll-smooth pb-3 hide-scrollbar" : "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}`}>
          {results.map((item, index) => {
            const image = imageUrl(item);
            const name = cardName(item);
            return <article key={item._id || index} className={`group h-[438px] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${type === "all" ? "w-[290px] shrink-0 snap-start sm:w-[310px]" : "w-full"}`}>
              <div className="relative h-[205px] overflow-hidden bg-orange-50">
                {image ? <img src={image} alt={name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" /> : <div className="flex h-full items-center justify-center text-[#F28A32]">{item.resultType === "train" ? <TrainFront size={42} /> : <CalendarDays size={42} />}</div>}
                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-extrabold capitalize text-[#102D52] shadow">{item.resultType === "activity" ? item.category || "Activity" : item.resultType === "package" ? item.packageCategory || "Holiday package" : item.resultType === "flight-hotel" ? "Flight + Hotel" : item.resultType}</span>
                {item.resultType === "hotel" && item.type && <span className="absolute bottom-3 left-3 rounded-lg bg-[#F28A32] px-3 py-1 text-xs font-bold text-white">{item.type}</span>}
              </div>
              <div className="flex h-[233px] flex-col p-4">
                <p className="flex items-center gap-1 text-sm font-semibold text-[#102D52]"><MapPin size={15} className="shrink-0 text-[#F28A32]" />{cardLocation(item)}</p>
                <h2 className="mt-1 line-clamp-1 text-lg font-bold text-[#102D52]">{name}</h2>
                <p className="mt-2 line-clamp-2 text-xs leading-5 text-gray-500">{item.description || item.duration || (item.resultType === "flight" ? `${item.departureTime} – ${item.arrivalTime} · ${item.duration}` : item.resultType === "train" ? `${item.departureTime} – ${item.arrivalTime} · ${item.travelClass}` : "Available to book")}</p>
                {(item.rating || item.stars) && <div className="mt-3 flex items-center gap-2"><span className="rounded-md bg-green-700 px-2 py-1 text-xs font-bold text-white">★ {item.rating || item.stars}</span><span className="text-xs text-gray-500">{item.reviews || 0} reviews</span></div>}
                <div className="mt-auto flex items-end justify-between gap-2 border-t border-gray-100 pt-3">
                  {cardPrice(item) != null ? <div><p className="text-xs text-gray-400">Starting price</p><p className="text-xl font-black text-[#102D52]">₹{Number(cardPrice(item)).toLocaleString("en-IN")}</p></div> : <span className="text-xs font-semibold text-gray-500">Check availability</span>}
                  <Link to={cardLink(item)} state={{ [item.resultType]: item }} className="shrink-0 rounded-xl bg-orange-500 px-3 py-2 text-[11px] font-medium text-white transition duration-200 hover:bg-orange-600 active:scale-95">View Details <ArrowRight className="ml-1 inline" size={13} /></Link>
                </div>
              </div>
            </article>;
          })}
        </div>}
      </section>
    </main>
  );
}
