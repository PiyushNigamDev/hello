
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Plane,
  Hotel,
  House,
  Package,
  TrainFront,
  CarFront,
  Compass,
  BusFront,
  Tag,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  TicketPercent,
  Search,
  Sparkles,
  // PlaneHotel
} from "lucide-react";
import { useNavigate } from "react-router-dom";
const categories = [
  { id: "all", label: "All Offers", icon: Tag },
  { id: "flights", label: "Flights", icon: Plane },
  { id: "flight-hotel", label: "Flights + Hotels", icon: Plane },
  { id: "hotels", label: "Hotels", icon: Hotel },
  { id: "villa", label: "Villa", icon: House },
  { id: "activities", label: "Activities", icon: Compass },
  { id: "transfers", label: "Airport Transfers", icon: BusFront },
  { id: "trains", label: "Trains", icon: TrainFront },
  { id: "packages", label: "Holiday Packages", icon: Package },
  { id: "cabs", label: "Cabs", icon: CarFront },
  // { id: "cabs", label: "Cabs", icon: CarFront },
];

const offers = [
  {
    id: 1,
    category: "flights",
    title: "Fly More, Pay Less",
    subtitle: "Save on your next flight adventure.",
    discount: "Up to 25% OFF",
    code: "FLYVNEX",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1000",
    validity: "31 December 2026",
    tag: "FLIGHT SPECIAL",
  },
  {
    id: 2,
    category: "hotels",
    title: "Stay in Style",
    subtitle: "Enjoy premium hotel stays at better prices.",
    discount: "Up to 40% OFF",
    code: "STAYVNEX",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000",
    validity: "31 December 2026",
    tag: "HOTEL DEAL",
  },
  {
    id: 3,
    category: "villa",
    title: "Your Private Escape",
    subtitle: "Make your holiday special with luxury villas.",
    discount: "Up to 30% OFF",
    code: "VILLAVNEX",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1000",
    validity: "31 December 2026",
    tag: "VILLA SPECIAL",
  },
  {
    id: 4,
    category: "packages",
    title: "Discover New Destinations",
    subtitle: "Explore unforgettable holiday experiences.",
    discount: "Up to 35% OFF",
    code: "HOLIDAYVNEX",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000",
    validity: "31 December 2026",
    tag: "HOLIDAY SPECIAL",
  },
  {
    id: 5,
    category: "trains",
    title: "Journey Made Better",
    subtitle: "Save more on your next train journey.",
    discount: "Up to 15% OFF",
    code: "TRAINVNEX",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1000",
    validity: "31 December 2026",
    tag: "TRAIN OFFER",
  },
  {
    id: 6,
    category: "cabs",
    title: "Ride into Savings",
    subtitle: "Enjoy comfortable rides at great prices.",
    discount: "Up to 20% OFF",
    code: "CABVNEX",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1000",
    validity: "31 December 2026",
    tag: "CAB OFFER",
  },
  {
    id: 7,
    category: "flight-hotel",
    title: "Fly and Stay Together",
    subtitle: "Save when you book your flight and hotel together.",
    discount: "Up to 30% OFF",
    code: "FLYSTAY",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1000",
    validity: "31 December 2026",
    tag: "FLIGHT + HOTEL",
  },
  {
    id: 8,
    category: "activities",
    title: "Make More Memories",
    subtitle: "Discover memorable tours and activities at your destination.",
    discount: "Up to 20% OFF",
    code: "EXPLOREVNEX",
    image: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1000",
    validity: "31 December 2026",
    tag: "ACTIVITY DEAL",
  },
  {
    id: 9,
    category: "transfers",
    title: "Easy Airport Transfers",
    subtitle: "Start your trip smoothly with a pre-booked ride.",
    discount: "Up to 15% OFF",
    code: "RIDEVNEX",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1000",
    validity: "31 December 2026",
    tag: "TRANSFER DEAL",
  },
];

const categoryByMode = {
  all: "all",
  stay: "hotels",
  flight: "flights",
  villa: "villa",
  "flight-hotel": "flight-hotel",
  activities: "activities",
  transfers: "transfers",
  train: "trains",
};

export default function Offers({ mode = "all" }) {
  const selectedCategory = categoryByMode[mode] || "all";
  const [activeCategory, setActiveCategory] = useState(selectedCategory);
  const [search, setSearch] = useState("");

  const categorySliderRef = useRef(null);
  const offerSliderRef = useRef(null);

  useEffect(() => {
    setActiveCategory(selectedCategory);
    setSearch("");
    offerSliderRef.current?.scrollTo({ left: 0 });
  }, [selectedCategory]);

  const modeCategories = selectedCategory === "all"
    ? categories
    : categories.filter((category) => category.id === selectedCategory);

  const filteredOffers = useMemo(() => {
    return offers.filter((offer) => {
      const matchesCategory = activeCategory === "all" || offer.category === activeCategory;

      const matchesSearch =
        offer.title.toLowerCase().includes(search.toLowerCase()) ||
        offer.subtitle.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const slide = (ref, direction, amount = 320) => {
    if (!ref.current) return;

    ref.current.scrollBy({
      left: direction * amount,
      behavior: "smooth",
    });
  };

  const handleBookNow = (offer) => {
    window.location.href =
      `/search?category=${offer.category}&offer=${offer.code}`;
  };

  const copyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      alert(`Offer code ${code} copied!`);
    } catch {
      alert(`Use this offer code: ${code}`);
    }
  };


const navigate = useNavigate();




  return (
    <main className="min-h-screen">

      {/* COMPACT OFFERS HEADER */}
      <section className="border-b border-blue-100 bg-white px-4 py-5 sm:px-8 sm:py-5">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-6 text-center">

          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full  px-4 py-1.5 
            text-xs font-bold tracking-[0.1em]
             text-orange-500 border  border-orange-500 bg-orange-50 ">
              <Sparkles size={15} />
              VNEX EXCLUSIVE DEALS
            </div>

            <h1 className="text-2xl font-bold text-blue-900 sm:text-3xl">
              Explore Travel Offers
            </h1>

            {/* <p className="mt-1 max-w-xl text-sm leading-6 text-gray-500">
              Discover exciting deals on flights, hotels, villas,
              holiday packages, trains and cabs.
            </p> */}
          </div>

          <div className="flex w-full max-w-xl items-center gap-2 rounded-2xl border border-blue-100 bg-white p-2 
          shadow-sm">
            <Search className="ml-2 shrink-0 text-gray-400" size={20} />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search offers..."
              className="min-w-0 flex-1 bg-transparent px-2 py-1 text-sm text-gray-800 outline-none"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-bold text-orange-600 hover:bg-orange-100"
              >
                Clear
              </button>
            )}
          </div>

        </div>
      </section>

      {/* CATEGORY SLIDER */}
      <section className="sticky top-0 z-30  border-b border-gray-200 bg-white shadow-sm backdrop-blur-xl">
        <div className="mx-auto max-w-7xl  px-3 py-2 sm:px-6">

          <div className="flex items-center gap-2">

            <button
              type="button"
              onClick={() => slide(categorySliderRef, -1, 250)}
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 text-[#102D52]
               hover:border-orange-400 hover:bg-orange-50 sm:flex"
            >
              <ChevronLeft size={19} />
            </button>

            <div
              ref={categorySliderRef}
              className="flex flex-1 items-center justify-start gap-2 overflow-x-auto scroll-smooth px-1 py-1"
              style={{ scrollbarWidth: "none" }}
            >
          {modeCategories.map((category) => {
                const Icon = category.icon;
                const selected = activeCategory === category.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category.id);
                      if (offerSliderRef.current) {
                        offerSliderRef.current.scrollTo({
                          left: 0,
                          behavior: "smooth",
                        });
                      }
                    }}
                    className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium 
                      transition-all duration-300 sm:px-5 sm:text-sm ${
                      selected
                        ? "border-gray-300 bg-orange-400 text-white shadow-md"
                        : "border-gray-200 bg-white text-gray-600 hover:border-orange-400 hover:bg-orange-50 hover:text-[#102D52]"
                    }`}
                  >
                    <Icon
                      size={17}
                      className={selected ? "text-white" : ""}
                    />
                    {category.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => slide(categorySliderRef, 1, 250)}
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 text-[#102D52] hover:border-orange-400 hover:bg-orange-50 sm:flex"
            >
              <ChevronRight size={19} />
            </button>

          </div>
        </div>
      </section>

      {/* OFFERS CAROUSEL */}
      <section className="mx-auto bg-white max-w-7xl px-4 py-6 sm:px-8 sm:py-8">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <div >
            <p className="mb-1 flex items-center gap-2 text-xs bg-orange-50 border border-orange-500 
            p-2 rounded-4xl font-bold uppercase tracking-[0.1em] text-[#F28A32]">
              <TicketPercent size={16} />
              Special Deals
            </p>

            <h2 className="text-xl font-bold text-blue-900 sm:text-2xl">
              {activeCategory === "all"
                ? "Popular Offers"
                : `${categories.find((c) => c.id === activeCategory)?.label} Offers`}
            </h2>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Find the perfect deal for your next journey.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full border border-orange-100 bg-orange-50 px-4 py-2 text-xs font-bold text-orange-600">
              {filteredOffers.length} Offers
            </span>

            <button
              type="button"
              onClick={() => slide(offerSliderRef, -1, 330)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-[#102D52] shadow-sm transition hover:border-orange-400 hover:bg-orange-50"
              aria-label="Previous offers"
            >
              <ChevronLeft size={19} />
            </button>

            <button
              type="button"
              onClick={() => slide(offerSliderRef, 1, 330)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-[#102D52] shadow-sm transition hover:border-orange-400 hover:bg-orange-50"
              aria-label="Next offers"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>

       
{filteredOffers.length > 0 ? (
  <div
    ref={offerSliderRef}
    className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-5"
    style={{ scrollbarWidth: "thin" }}
  >
    {filteredOffers.map((offer) => (
      <article
        key={offer.id}
        className="group relative flex w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-orange-200 hover:shadow-[0_18px_40px_rgba(16,45,82,0.13)] sm:w-[300px]"
      >
        {/* IMAGE SECTION */}
        <div className="relative h-44 overflow-hidden">
          <img
            src={offer.image}
            alt={offer.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#102D52]/90 via-[#102D52]/10 to-black/10" />

          {/* Category Badge */}
          <span className="absolute left-3 top-3 rounded-full border border-white/40 bg-white/95 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#102D52] shadow-sm">
            {offer.tag}
          </span>

          {/* Discount */}
          <div className="absolute bottom-3 left-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">
              Special Savings
            </p>

            <p className="mt-0.5 text-2xl font-bold tracking-tight text-white drop-shadow-lg">
              {offer.discount}
            </p>
          </div>

          {/* Decorative Arrow */}
          <div className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-[#F28A32]">
            <ArrowRight size={17} />
          </div>
        </div>

        {/* CONTENT SECTION */}
        <div className="flex flex-1 flex-col p-4">

          {/* Title */}
          <h3 className="line-clamp-1 text-base font-bold text-[#102D52] transition-colors duration-300 group-hover:text-[#F28A32]">
            {offer.title}
          </h3>

          {/* Description */}
          <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-slate-500">
            {offer.subtitle}
          </p>

          {/* Offer Information */}
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-[#F28A32]">
                <Clock size={15} />
              </div>

              <div>
                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                  Offer Validity
                </p>

                <p className="mt-0.5 text-xs font-bold text-[#102D52]">
                  {offer.validity}
                </p>
              </div>
            </div>

            <span className="rounded-full bg-green-50 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wide text-green-700">
              Available
            </span>
          </div>

          {/* Explore Button */}
          <button
            type="button"
 onClick={() =>
    navigate("/offer-details", {
      state: { offer },
    })
  }            className="mt-4 flex w-full items-center justify-between rounded-xl bg-blue-200
             px-4 py-3 text-xs font-medium text-blue-900 shadow-sm transition-all duration-300
              hover:bg-[#F28A32] hover:shadow-lg active:scale-[0.97] hover:text-white"
          >
            <span>Explore This Offer</span>

            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight size={15} />
            </span>
          </button>

        </div>
      </article>
    ))}
  </div>
) : (
  <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
    <Tag className="mx-auto mb-3 text-orange-400" size={38} />

    <h3 className="text-lg font-bold text-[#102D52]">
      No Offers Found
    </h3>

    <p className="mt-2 text-sm text-slate-500">
      Try another category or search for a different offer.
    </p>

    <button
      type="button"
      onClick={() => {
        setActiveCategory("all");
        setSearch("");
      }}
      className="mt-5 rounded-xl bg-[#102D52] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#F28A32]"
    >
      View All Offers
    </button>
  </div>
)}
      </section>

      {/* COMPACT BOTTOM BANNER */}
      
<section className="container mx-auto mb-10 w-full max-w-[1200px] px-4 sm:px-6 lg:px-0">
  <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-[#102D52] via-[#183E67] to-[#244F78] px-6 py-7 shadow-lg sm:px-10 sm:py-8">

    <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">

      {/* LEFT CONTENT */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-orange-300">
          Travel smarter with VNEX
        </p>

        <h2 className="mt-2 text-xl font-black text-white sm:text-2xl">
          Your Next Journey Starts Here.
        </h2>

        <p className="mt-1 text-xs text-blue-100 sm:text-sm">
          Explore exciting deals and make every trip memorable.
        </p>
      </div>

      {/* RIGHT BUTTON */}
      <button
        type="button"
        onClick={() => {
          window.location.href = "/";
        }}
        className="flex shrink-0 items-center gap-2 rounded-xl bg-[#F28A32] px-6 py-3 text-sm font-extrabold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#102D52]"
      >
        Explore Holidays
        <ArrowRight size={17} />
      </button>

    </div>
  </div>
</section>

    </main>
  );
}
