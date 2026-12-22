
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";


function ExploreIndia({ mode = "stay" }) {
const modeLabel = {
  stay: "stays",
  flight: "flights",
  villa: "villas",
  "flight-hotel": "flight and hotel trips",
  activities: "activities",
  transfers: "airport transfers",
  train: "train journeys",
}[mode] || "trips";



const destinations = [
  "New Delhi",
  "Mumbai",
  "Jaipur",
  "Varanasi",
  "Agra",
  "Goa",
  "Udaipur",
  "Jodhpur",
  "Jaisalmer",
  "Amritsar",
  "Lucknow",
  "Kolkata",
  "Hyderabad",
  "Bengaluru",
  "Chennai",
  "Kochi",
  "Mysuru",
  "Hampi",
  "Puducherry",
  "Shimla",
  "Manali",
  "Dharamshala",
  "Dalhousie",
  "Srinagar",
  "Gulmarg",
  "Leh",
  "Gangtok",
  "Darjeeling",
  "Shillong",
  "Cherrapunji",
  "Guwahati",
  "Tawang",
  "Nainital",
  "Mussoorie",
  "Rishikesh",
  "Haridwar",
  "Dehradun",
  "Munnar",
  "Alleppey",
  "Ooty",
  "Coorg",
  "Mahabalipuram",
  "Madurai",
  "Bhuj",
  "Khajuraho",
  "Orchha",
  "Bhopal",
  "Indore",
  "Visakhapatnam",
  "Puri",
];
const [cityImages, setCityImages] = useState({});

useEffect(() => {
  let cancelled = false;

  const loadCityImages = async () => {
    const imageResults = {};

    await Promise.all(
      destinations.map(async (city) => {
        try {
          const params = new URLSearchParams({
            action: "query",
            generator: "search",
            gsrsearch: `${city} India city landmark`,
            gsrnamespace: "6",
            gsrlimit: "1",
            prop: "imageinfo",
            iiprop: "url",
            iiurlwidth: "700",
            format: "json",
            origin: "*",
          });

          const response = await fetch(
            `https://commons.wikimedia.org/w/api.php?${params}`
          );

          if (!response.ok) return;

          const data = await response.json();
          const pages = Object.values(data.query?.pages || {});
          const image = pages[0]?.imageinfo?.[0]?.thumburl;

          if (image) {
            imageResults[city] = image;
          }
        } catch (error) {
          console.error(`Image loading failed for ${city}:`, error);
        }
      })
    );

    if (!cancelled) {
      setCityImages(imageResults);
    }
  };

  loadCityImages();

  return () => {
    cancelled = true;
  };
}, []);




const fallbackImage =
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=85";

const destinationImages = {
  "New Delhi":
    "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=700&q=85",

  Goa:
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=700&q=85",

  Agra:
    "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=700&q=85",
};






  const sliderRef = useRef(null);
  const navigate = useNavigate();

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateArrows = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    setCanScrollLeft(slider.scrollLeft > 5);

    setCanScrollRight(
      slider.scrollLeft + slider.clientWidth < slider.scrollWidth - 5
    );
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    updateArrows();

    slider.addEventListener("scroll", updateArrows);
    window.addEventListener("resize", updateArrows);

    return () => {
      slider.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows]);

  const handleSlide = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction * 700,
      behavior: "smooth",
    });
  };

  const handleDestination = (city) => {
    navigate(
      `/search?${new URLSearchParams({
        type: "destination",
        destination: city,
        mode,
      }).toString()}`
    );
  };

  return (
    <section className="w-full bg-white py-8 sm:py-5">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">

        {/* Heading and navigation */}
        <div className="mb-6 flex items-end justify-between gap-3">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F28A32]">
              <Star size={13} fill="#F28A32" />
              Incredible India
            </p>

            <h2 className="text-xl font-bold text-blue-900 sm:text-2xl">
              Explore India for {modeLabel}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Find Indian destinations for your next {modeLabel}.
            </p>
          </div>

          {/* Arrows outside the slider */}
          <div className="flex flex-shrink-0 items-center gap-2">
            {canScrollLeft && (
              <button
                type="button"
                onClick={() => handleSlide(-1)}
                aria-label="Scroll to previous destinations"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#102D52] shadow-sm transition hover:border-[#F28A32] hover:bg-[#F28A32] hover:text-white"
              >
                <ChevronLeft size={21} />
              </button>
            )}

            {canScrollRight && (
              <button
                type="button"
                onClick={() => handleSlide(1)}
                aria-label="Scroll to next destinations"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#102D52] shadow-sm transition hover:border-[#F28A32] hover:bg-[#F28A32] hover:text-white"
              >
                <ChevronRight size={21} />
              </button>
            )}
          </div>
        </div>

        {/* Destination slider */}
        <div
          ref={sliderRef}
          onScroll={updateArrows}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4"
          style={{ scrollbarWidth: "none" }}
        >
          {destinations.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => handleDestination(city)}
              className="group w-[210px] flex-shrink-0 snap-start text-left sm:w-[225px]"
            >
              {/* Image only - no text on image */}
              <div className="h-[155px] overflow-hidden rounded-2xl bg-gray-100 sm:h-[165px]">
              <img
  src={cityImages[city] || destinationImages[city] || fallbackImage}
  alt={`${city}, India`}
  loading="lazy"
  onError={(e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallbackImage;
  }}
  className="h-full w-full rounded-2xl object-cover transition-transform duration-700 group-hover:scale-110"
/>  </div>

              {/* City name outside image */}
              <div className="mt-3 flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold text-[#102D52] transition group-hover:text-[#F28A32]">
                  {city}
                </h3>

                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-gray-200 text-[#102D52] transition group-hover:border-[#F28A32] group-hover:bg-[#F28A32] group-hover:text-white">
                  <ChevronRight size={17} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExploreIndia;
