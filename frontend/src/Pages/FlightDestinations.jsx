import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronDown, MapPin, Plane, SlidersHorizontal } from "lucide-react";

const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/+$/, "");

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

const text = (value) => String(value || "").trim();
const flightCountry = (flight, cityField, countryField) =>
  text(flight[countryField]) || countryByCity[text(flight[cityField]).toLowerCase()] || "";

export default function FlightDestinations() {
  const [searchParams, setSearchParams] = useSearchParams();
  const country = searchParams.get("country") || "";
  const city = searchParams.get("city") || "";
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState("");
  const [stopFilter, setStopFilter] = useState("any");

  useEffect(() => {
    fetch(`${API_BASE}/flights`)
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Unable to load flights")))
      .then((result) => setFlights(Array.isArray(result.data) ? result.data : []))
      .catch(() => setFlights([]))
      .finally(() => setLoading(false));
  }, []);

  const countries = useMemo(() => [...new Set(flights
    .flatMap((flight) => [
      flightCountry(flight, "fromCity", "fromCountry"),
      flightCountry(flight, "toCity", "toCountry"),
    ])
    .filter(Boolean))].sort(), [flights]);

  const cities = useMemo(() => [...new Set(flights
    .filter((flight) => flightCountry(flight, "toCity", "toCountry") === country)
    .map((flight) => text(flight.toCity))
    .filter(Boolean))].sort(), [flights, country]);

  const results = useMemo(() => flights.filter((flight) => {
    const destinationCountry = flightCountry(flight, "toCity", "toCountry");
    if (country && destinationCountry !== country) return false;
    if (city && text(flight.toCity).toLowerCase() !== city.toLowerCase()) return false;
    if (stopFilter === "direct" && Number(flight.stops || 0) !== 0) return false;
    if (stopFilter === "one" && Number(flight.stops || 0) !== 1) return false;
    return true;
  }), [flights, country, city, stopFilter]);

  const selectCity = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set("city", value);
    else next.delete("city");
    setSearchParams(next);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="bg-[#102D52] px-4 py-7 text-white">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-sm font-semibold text-orange-300">Flights to</p>
          <h1 className="mt-1 text-3xl font-black">{city || country || "All destinations"}</h1>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1200px] gap-6 px-4 py-7 md:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-4 shadow-sm md:sticky md:top-6">
          <div className="flex items-center gap-2 border-b pb-3 font-bold text-[#102D52]">
            <SlidersHorizontal size={18} /> Filters
          </div>

          <div className="py-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-500">Country</p>
            <div className="max-h-52 space-y-1 overflow-auto">
              {countries.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSearchParams({ country: item })}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm font-semibold ${country === item ? "bg-orange-50 text-[#F28A32]" : "text-gray-700 hover:bg-slate-50"}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {cities.length > 0 && (
            <div className="border-t py-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-500">City</p>
              <button type="button" onClick={() => selectCity("")} className={`mb-1 block w-full rounded-lg px-3 py-2 text-left text-sm ${city ? "text-gray-700" : "bg-orange-50 font-bold text-[#F28A32]"}`}>All cities</button>
              {cities.map((item) => (
                <button key={item} type="button" onClick={() => selectCity(item)} className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${city === item ? "bg-orange-50 font-bold text-[#F28A32]" : "text-gray-700 hover:bg-slate-50"}`}>{item}</button>
              ))}
            </div>
          )}

          <div className="border-t py-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-500">Stops</p>
            {[["any", "Any"], ["direct", "Direct only"], ["one", "1 stop"]].map(([value, label]) => (
              <label key={value} className="flex items-center gap-2 py-1 text-sm text-gray-700">
                <input type="radio" name="stops" checked={stopFilter === value} onChange={() => setStopFilter(value)} className="accent-[#F28A32]" />
                {label}
              </label>
            ))}
          </div>
        </aside>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-black text-[#102D52]">{loading ? "Loading flights…" : `We found ${results.length} flight options`}</h2>
          </div>

          <div className="space-y-4">
            {results.map((flight) => {
              const expanded = expandedId === (flight._id || flight.flightID);
              const logo = flight.airlineLogo?.data
                ? `data:${flight.airlineLogo.contentType || "image/png"};base64,${flight.airlineLogo.data}`
                : "";
              return (
                <article key={flight._id || flight.flightID} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                  <div className="grid items-center gap-5 lg:grid-cols-[1fr_150px]">
                    <div className="grid items-center gap-4 sm:grid-cols-[55px_1fr]">
                      <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-slate-50">
                        {logo ? <img src={logo} alt="" className="h-full w-full object-contain" /> : <Plane className="text-[#F28A32]" />}
                      </div>
                      <div>
                        <p className="font-bold text-[#102D52]">{flight.airlineName} · {flight.flightNumber}</p>
                        <div className="mt-3 grid grid-cols-[90px_1fr_90px] items-center gap-3">
                          <div><p className="text-xl font-black text-[#102D52]">{flight.departureTime}</p><p className="text-xs text-gray-500">{flight.fromCity} · {flight.fromAirportCode}</p></div>
                          <div className="text-center"><p className="text-xs text-green-700">{Number(flight.stops || 0) === 0 ? "Direct" : `${flight.stops} stop`}</p><div className="my-1 h-px bg-gray-300" /><p className="text-xs text-gray-500">{flight.duration}</p></div>
                          <div className="text-right"><p className="text-xl font-black text-[#102D52]">{flight.arrivalTime}</p><p className="text-xs text-gray-500">{flight.toCity} · {flight.toAirportCode}</p></div>
                        </div>
                      </div>
                    </div>
                    <div className="border-t pt-4 text-right lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                      <p className="text-xs text-gray-500">From</p>
                      <p className="text-2xl font-black text-[#102D52]">₹{Number(flight.price || 0).toLocaleString("en-IN")}</p>
                      <button type="button" onClick={() => setExpandedId(expanded ? "" : (flight._id || flight.flightID))} className="mt-3 w-full rounded-lg border border-blue-500 px-3 py-2 text-sm font-bold text-blue-600 hover:bg-blue-50">
                        {expanded ? "Hide details" : "View details"}
                      </button>
                    </div>
                  </div>
                  {expanded && (
                    <div className="mt-5 grid gap-3 border-t pt-4 text-sm text-gray-600 sm:grid-cols-3">
                      <p><b className="text-[#102D52]">Cabin:</b> {flight.cabinClass}</p>
                      <p><b className="text-[#102D52]">Seats:</b> {flight.availableSeats}</p>
                      <p><b className="text-[#102D52]">Baggage:</b> {flight.checkInBaggage}</p>
                      <p><b className="text-[#102D52]">Meals:</b> {flight.mealIncluded ? "Included" : "Not included"}</p>
                      <p><b className="text-[#102D52]">Refundable:</b> {flight.refundable ? "Yes" : "No"}</p>
                      <p><b className="text-[#102D52]">Aircraft route:</b> {flight.fromAirport} – {flight.toAirport}</p>
                    </div>
                  )}
                </article>
              );
            })}
            {!loading && results.length === 0 && (
              <div className="rounded-2xl border border-dashed bg-white p-10 text-center text-gray-500">No flights found for this selection.</div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
