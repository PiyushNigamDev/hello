
import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Search, MapPin, X , Star } from "lucide-react";

const propertyTypes = [
  {
    name: "Hotels",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Apartment",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Resorts",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Villas",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Cottages",
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Glamping Sites",
    image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Vacation Homes",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Guest Homes",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Hostels",
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=700&q=85",
  },
 {
  name: "Motels",
  image: "https://images.squarespace-cdn.com/content/v1/6802864dfb596859d455b158/267a9e69-6f08-4bc1-bdaa-1941641176b8/Surfside%2BMotel%2BDrone-13.jpg",
},
];

function BrowsePropertyType() {
  const sliderRef = useRef(null);
  const navigate = useNavigate();

  const [selectedType, setSelectedType] = useState("");
  const [destination, setDestination] = useState("");

  const slide = (direction) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction * 260,
        behavior: "smooth",
      });
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams({
      type: "property",
      propertyType: selectedType,
      category: selectedType === "Hotels" ? "hotel" : selectedType.toLowerCase().replaceAll(" ", "-"),
      destination,
    });

    if (selectedType === "Hotels") params.set("hotel", destination);

    navigate(`/search?${params.toString()}`);
  };

  return (
    <section className="w-full bg-white py-5 sm:py-7">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">

        {/* Heading and slider arrows */}
        <div className="mb-4 flex items-center justify-between">
          <div >
            <p className="inline-flex items-center gap-2 border rounded-full p-2 text-xs font-bold
             bg-orange-50 uppercase tracking-[0.1em] text-[#F28A32]">
  <Star size={16} fill="#F28A32" color="#F28A32" />
  Find your perfect stay
</p>
            <h2 className="mt-1 text-xl font-extrabold text-blue-900 sm:text-2xl">
              Browse by Property Type
            </h2>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => slide(-1)}
              aria-label="Previous properties"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-[#102D52] transition hover:bg-[#102D52] hover:text-white"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={() => slide(1)}
              aria-label="Next properties"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-[#102D52] transition hover:bg-[#102D52] hover:text-white"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Property image slider: section slider height 300px */}
        <div
          ref={sliderRef}
          className="flex h-[300px] snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3"
          style={{ scrollbarWidth: "thin" }}
        >
          {propertyTypes.map((property) => (
            <button
              key={property.name}
              type="button"
              onClick={() => {
                setSelectedType(property.name);
                setDestination("");
              }}
              className={`group w-[190px] flex-shrink-0 snap-start overflow-hidden rounded-2xl text-left transition duration-300 sm:w-[210px] ${
                selectedType === property.name
                  ? "ring-2 ring-[#F28A32] ring-offset-2"
                  : ""
              }`}
            >
              <div className="relative h-[250px] overflow-hidden rounded-2xl">
                <img
                  src={property.image}
                  alt={property.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />

                <h3 className="absolute bottom-4 left-3 right-3 text-lg font-bold text-white drop-shadow-lg">
                  {property.name}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {/* Search panel appears after selecting a property */}
        {selectedType && (
          <div className="mt-5 rounded-2xl border border-orange-100 bg-white p-4 shadow-lg sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#F28A32]">
                  Explore your stay
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-[#102D52]">
                  Search {selectedType}
                </h3>
              </div>

              <button
                onClick={() => setSelectedType("")}
                aria-label="Close search"
                className="rounded-full bg-gray-100 p-2 text-gray-600 transition hover:bg-gray-200"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={handleSearch}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <div className="flex min-h-[52px] flex-1 items-center gap-3 rounded-xl border border-gray-200 px-4">
                <MapPin size={20} className="text-[#F28A32]" />
                <input
                  type="text"
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Enter city or destination"
                  className="w-full bg-transparent text-sm font-medium text-[#102D52] outline-none placeholder:text-gray-400"
                />
              </div>

              <button
                type="submit"
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#F28A32] px-7 font-bold text-white transition hover:bg-[#df7520] active:scale-95"
              >
                <Search size={19} />
                Search {selectedType}
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}

export default BrowsePropertyType;
