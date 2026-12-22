
import React from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowUpRight } from "lucide-react";

const featuredDestinations = [
  {
    id: 1,
    name: "New Delhi",
    state: "India",
    subtitle: "History, culture & modern lifestyle",
   image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=85",
},
  {
    id: 2,
    name: "Goa",
    state: "India",
    subtitle: "Beaches, sunsets & unforgettable escapes",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85",
 },
];

const otherDestinations = [
  {
    id: 3,
    name: "Lucknow",
    state: "Uttar Pradesh",
    image:
      "https://assets.cntraveller.in/photos/677bd97acdf29babbe8677a0/1%3A1/w_2000%2Ch_2000%2Cc_limit/GettyImages-159000473.jpg",
  },
  {
    id: 4,
    name: "Jaipur",
    state: "Rajasthan",
    image:
      "https://thrillophiliareviews.com/content/images/2025/01/1x9c20uq3a9joj1t8r0p5lgerbuf_456.jpg",
  },
  {
    id: 5,
    name: "Agra",
    state: "Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 6,
    name: "Varanasi",
    state: "Uttar Pradesh",
    image:
      "https://www.intrepidtravel.com/v3/assets/blt0de87ff52d9c34a8/blt82411cc523e73774/63c8c5217431781a216af778/india_varanasi_colourful-river-houses-light.jpg?auto=webp&branch=prd&format=pjpg&quality=75&width=1240",
  },
];

function TrendingDestinations({ mode = "stay" }) {
  const navigate = useNavigate();
  const modeLabel = {
    stay: "stays",
    flight: "flights",
    villa: "villas",
    "flight-hotel": "flight and hotel trips",
    activities: "activities",
    transfers: "airport transfers",
    train: "train journeys",
  }[mode] || "trips";

  const exploreDestination = (destination) => {
    const params = new URLSearchParams({
      type: "destination",
      destination: destination,
      mode,
    });

    navigate(`/search?${params.toString()}`);
  };

  const DestinationCard = ({ destination, featured = false }) => (
    <button
      type="button"
      onClick={() => exploreDestination(destination.name)}
      className={`group relative block w-full overflow-hidden rounded-2xl text-left shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${
        featured ? "h-[260px] sm:h-[300px] lg:h-[320px]" : "h-[190px] sm:h-[220px]"
      }`}
    >
      {/* Destination Image */}
      <img
        src={destination.image}
        alt={`${destination.name}, ${destination.state}`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Dark Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#081D36]/90 via-[#102D52]/15 to-black/5 transition-all duration-500 group-hover:from-[#081D36]/95" />

      {/* Featured Badge */}
      {featured && (
        <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/20 px-3 py-1.5 
        text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
          Popular Destination
        </span>
      )}

      {/* Destination Details */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="mb-1 flex items-center gap-1.5 text-white/80">
              <MapPin size={13} />
              <span className="text-[10px] font-semibold uppercase tracking-wider">
                {destination.state}
              </span>
            </div>

            <h3
              className={`font-bold tracking-tight text-white ${
                featured ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
              }`}
            >
              {destination.name}
            </h3>

            {featured && (
              <p className="mt-1 text-xs text-white/80">
                {destination.subtitle}
              </p>
            )}
          </div>

          {/* Explore Arrow */}
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-[#F28A32] group-hover:bg-[#F28A32]">
            <ArrowUpRight size={19} />
          </span>
        </div>
      </div>
    </button>
  );

  return (
    <section className="w-full bg-white py-7 sm:py-8">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADING */}
        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 
            px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F28A32]">
              <MapPin size={13} />
              Explore India
            </span>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-blue-900 sm:text-3xl lg:text-3xl">
              Destinations for {modeLabel}
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
              Find destinations to inspire your {modeLabel} with VNEX Holidays.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/search?type=destination")}
            className="inline-flex items-center gap-2 self-start text-xs font-medium text-[#102D52] transition hover:text-[#F28A32] sm:self-auto"
          >
            Explore All Destinations
            <ArrowUpRight size={17} />
          </button>
        </div>

        {/* FIRST ROW - 2 LARGE DESTINATIONS */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {featuredDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              featured={true}
            />
          ))}
        </div>

        {/* SECOND ROW - 4 CITY DESTINATIONS */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {otherDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default TrendingDestinations;
