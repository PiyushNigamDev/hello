
import React, { useRef } from "react";
import {
  Hotel,
  MapPin,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  Sparkles,
} from "lucide-react";

const hotels = [
  {
    id: 1,
    name: "The Grand Palace",
    location: "Jaipur, Rajasthan",
    rating: "4.9",
    price: "₹4,999",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    tag: "Luxury Stay",
  },
  {
    id: 2,
    name: "Ocean Pearl Resort",
    location: "Goa, India",
    rating: "4.8",
    price: "₹5,499",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
    tag: "Beach Resort",
  },
  {
    id: 3,
    name: "Mountain View Retreat",
    location: "Manali, Himachal",
    rating: "4.7",
    price: "₹3,999",
    image:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800",
    tag: "Mountain Stay",
  },
  {
    id: 4,
    name: "Royal Heritage Hotel",
    location: "Udaipur, Rajasthan",
    rating: "4.9",
    price: "₹6,299",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    tag: "Premium Hotel",
  },
  {
    id: 5,
    name: "The Urban Escape",
    location: "Mumbai, India",
    rating: "4.6",
    price: "₹3,499",
    image:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    tag: "City Hotel",
  },
];

export default function Flagship() {
  const sliderRef = useRef(null);

  const slide = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction * 280,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full px-4 py-8 sm:px-6 lg:px-8">

      <div className="mx-auto flex h-auto min-h-[400px] w-full max-w-[1200px] flex-col items-stretch justify-center gap-4 overflow-hidden rounded-3xl bg-white/70 px-4 py-5 shadow-sm sm:h-[400px] sm:flex-row sm:items-center sm:gap-6 sm:px-8 lg:gap-10">

        {/* LEFT SIDE CONTENT */}
        <div className="flex h-auto w-full shrink-0 flex-col items-center justify-center text-center sm:h-full sm:w-[260px] lg:w-[290px]">

          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-100 text-[#F28A32]">
            <Hotel size={23} />
          </div>

          <p className="mb-2 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F28A32] sm:text-xs">
            <Sparkles size={14} />
            VNEX Holidays
          </p>

          <h2 className="text-2xl font-black leading-tight text-[#102D52] sm:text-3xl lg:text-4xl">
            Flagship
            <span className="block text-[#F28A32]">
              Hotel Stores
            </span>
          </h2>

          <p className="mt-3 text-xs leading-6 text-gray-500 sm:text-sm">
            Discover handpicked luxury hotels, premium resorts
            and beautiful stays for your next journey.
          </p>

          <button
            type="button"
            onClick={() => {
              window.location.href = "/hotels";
            }}
            className="mt-5 flex w-fit items-center justify-center gap-2 rounded-xl bg-[#102D52] px-4 py-3 text-xs font-bold text-white shadow-lg transition-all hover:bg-[#F28A32] sm:text-sm"
          >
            Explore Hotels
            <ArrowRight size={16} />
          </button>

          {/* SLIDER CONTROLS */}
          <div className="mt-6 hidden items-center justify-center gap-3 sm:flex">
            <button
              type="button"
              onClick={() => slide(-1)}
              aria-label="Previous hotels"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-[#102D52] transition hover:border-orange-400 hover:text-orange-500"
            >
              <ChevronLeft size={19} />
            </button>

            <button
              type="button"
              onClick={() => slide(1)}
              aria-label="Next hotels"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-[#102D52] transition hover:border-orange-400 hover:text-orange-500"
            >
              <ChevronRight size={19} />
            </button>

            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              Explore stays
            </span>
          </div>
        </div>

        {/* RIGHT SIDE HOTEL SLIDER */}
        <div
          ref={sliderRef}
          className="flex h-[340px] min-w-0 w-full flex-1 items-center gap-4 overflow-x-auto scroll-smooth py-2 sm:h-full"
          style={{ scrollbarWidth: "none" }}
        >
          {hotels.map((hotel) => (
            <article
              key={hotel.id}
              className="group relative h-[340px] w-[215px] shrink-0 overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:w-[235px]"
            >
              {/* HOTEL IMAGE */}
              <div className="relative h-[205px] overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#102D52]/70 via-transparent to-transparent" />

                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1.5 text-[10px] font-extrabold text-[#102D52] shadow">
                  {hotel.tag}
                </span>

                <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-lg bg-white/95 px-2 py-1 text-xs font-bold text-[#102D52]">
                  <Star size={13} fill="#F28A32" color="#F28A32" />
                  {hotel.rating}
                </div>
              </div>

              {/* HOTEL DETAILS */}
              <div className="p-3.5">
                <h3 className="truncate text-sm font-extrabold text-[#102D52]">
                  {hotel.name}
                </h3>

                <p className="mt-1 flex items-center gap-1 text-[10px] text-gray-500">
                  <MapPin size={12} className="text-[#F28A32]" />
                  {hotel.location}
                </p>

                <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
                  <div>
                    <p className="text-[9px] text-gray-400">
                      Starting from
                    </p>
                    <p className="text-base font-black text-[#102D52]">
                      {hotel.price}
                      <span className="text-[9px] font-medium text-gray-400">
                        {" "}/night
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      window.location.href =
                        `/hotels?hotel=${encodeURIComponent(hotel.name)}`;
                    }}
                    className="rounded-lg bg-orange-50 px-3 py-2 text-[10px] font-bold text-[#F28A32] transition hover:bg-[#F28A32] hover:text-white"
                  >
                    View
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
