
import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, MapPin, Moon } from "lucide-react";

const weekendDeals = [
  {
    city: "Goa",
    title: "Luxury Beach Resort",
    country: "India",
    rating: "Excellent",
    reviews: "1,245 reviews",
    stars: 5,
    nights: 2,
    mrp: 12999,
    price: 8999,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=85",
  },
  {
    city: "Jaipur",
    title: "Royal Heritage Palace",
    country: "India",
    rating: "Wonderful",
    reviews: "986 reviews",
    stars: 5,
    nights: 2,
    mrp: 15999,
    price: 10999,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85",
  },
  {
    city: "Manali",
    title: "Mountain View Retreat",
    country: "India",
    rating: "Excellent",
    reviews: "752 reviews",
    stars: 5,
    nights: 3,
    mrp: 11999,
    price: 7999,
    image: "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?auto=format&fit=crop&w=900&q=85",
  },
  {
    city: "Udaipur",
    title: "Lake View Luxury Stay",
    country: "India",
    rating: "Wonderful",
    reviews: "1,102 reviews",
    stars: 5,
    nights: 2,
    mrp: 18999,
    price: 12999,
    image: "https://images.unsplash.com/photo-1582610116397-edb318620f90?auto=format&fit=crop&w=900&q=85",
  },
  {
    city: "Mumbai",
    title: "Premium City Hotel",
    country: "India",
    rating: "Good",
    reviews: "645 reviews",
    stars: 4,
    nights: 2,
    mrp: 9999,
    price: 6999,
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=85",
  },
  {
    city: "Munnar",
    title: "Green Valley Resort",
    country: "India",
    rating: "Wonderful",
    reviews: "834 reviews",
    stars: 5,
    nights: 3,
    mrp: 14999,
    price: 9999,
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=900&q=85",
  },
];

function WeekendDeals() {
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateArrows = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    setCanScrollLeft(slider.scrollLeft > 5);
    setCanScrollRight(
      slider.scrollLeft + slider.clientWidth < slider.scrollWidth - 5
    );
  };

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, []);

  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction * 340,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full bg-white py-10">
      <div className="mx-auto max-w-[1200px] px-4">

        {/* Heading */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="mb-2 text-xs font-bold border border-orange-500 p-2 rounded-4xl
            bg-orange-50 uppercase tracking-[0.1em] text-[#F28A32]">
              ✦ Special weekend escapes
            </p>
            <h2 className="text-xl font-bold text-blue-900 sm:text-2xl">
              Deals for the weekend
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Discover amazing stays at special prices.
            </p>
          </div>

          {/* Outside slider arrows */}
          <div className="flex gap-2">
            {canScrollLeft && (
              <button
                onClick={() => scrollSlider(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#102D52] shadow-sm transition hover:bg-[#102D52] hover:text-white"
                aria-label="Previous deals"
              >
                <ChevronLeft size={21} />
              </button>
            )}

            {canScrollRight && (
              <button
                onClick={() => scrollSlider(1)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#102D52] text-white shadow-sm transition hover:bg-[#F28A32]"
                aria-label="Next deals"
              >
                <ChevronRight size={21} />
              </button>
            )}
          </div>
        </div>

        {/* Slider: 450px height */}
        <div
          ref={sliderRef}
          onScroll={updateArrows}
          className="flex h-[450px] snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-hidden scroll-smooth pb-2"
          style={{ scrollbarWidth: "thin" }}
        >
          {weekendDeals.map((deal, index) => (
            <div
              key={index}
              className="group h-[438px] w-[290px] flex-shrink-0 snap-start overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[310px]"
            >
              {/* Image */}
              <div className="relative h-[205px] overflow-hidden">
                <img
                  src={deal.image}
                  alt={deal.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#102D52] shadow">
                  Weekend Deal
                </span>

                <span className="absolute bottom-3 left-3 rounded-lg bg-[#F28A32] px-3 py-1 text-xs font-bold text-white">
                  Special Price
                </span>
              </div>

              {/* Details */}
              <div className="flex h-[233px] flex-col p-4">

                <div className="flex items-center gap-1 text-sm font-semibold text-[#102D52]">
                  <MapPin size={15} className="text-[#F28A32]" />
                  {deal.city},   <span className="mt-1 text-xs font-medium text-gray-500">
                  {deal.country}
                </span>
                </div>

                <h3 className="mt-1 line-clamp-1 text-lg font-bold text-[#102D52]">
                  {deal.title}
                </h3>

                {/* <p className="mt-1 text-xs font-medium text-gray-500">
                  {deal.country}
                </p> */}

                {/* Rating */}
                <div className="mt-3 flex items-center gap-2">
                  <span className="flex items-center gap-1 rounded-md bg-green-700 px-2 py-1 text-xs font-bold text-white">
                    <Star size={12} fill="white" />
                    {deal.rating}
                  </span>

                  <span className="text-xs text-gray-500">
                    {deal.reviews}
                  </span>
                </div>

                <div className="mt-auto flex items-end justify-between gap-2 border-t border-gray-100 pt-3">

                  {/* Nights */}
                  <div className="flex items-center gap-1 text-xs font-semibold text-gray-600">
                    <Moon size={15} className="text-[#F28A32]" />
                    {deal.nights} Nights
                  </div>

                  {/* Price */}
                  <div className="text-right">
                    <p className="text-xs text-gray-400">
                      MRP{" "}
                      <span className="line-through">
                        ₹{deal.mrp.toLocaleString("en-IN")}
                      </span>
                    </p>

                    <p className="text-xl font-black text-[#102D52]">
                      ₹{deal.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WeekendDeals;
