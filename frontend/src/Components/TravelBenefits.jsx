
import React, { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Star } from "lucide-react";
const travelCards = [
  {
    id: 1,
    mode: "flight",
    title: "Flights",
    description: "Find amazing flight deals and travel to your favourite destinations.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=85",
    link: "/flights",
  },
//   {
//     id: 2,
//     title: "Cars",
//     description: "Enjoy comfortable rides and explore every destination your way.",
//     image:
//       "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85",
//     link: "/cabs",
//   },
  {
    id: 3,
    mode: "stay",
    title: "Hotels",
    description: "Discover premium hotels and wonderful stays at great prices.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85",
    link: "/hotels",
  },
  {
    id: 4,
    mode: "villa",
    title: "Villas",
    description: "Experience beautiful villas, private pools and relaxing holidays.",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85",
    link: "/villas",
  },
  {
    id: 5,
    mode: "flight-hotel",
    title: "Flight + Hotel",
    description: "Plan flights and stays together for a smoother holiday.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=85",
    link: "/flight-hotel",
  },
  {
    id: 6,
    mode: "activities",
    title: "Activities",
    description: "Find memorable tours and experiences for every trip.",
    image: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=900&q=85",
    link: "/activities",
  },
  {
    id: 7,
    mode: "transfers",
    title: "Airport Transfers",
    description: "Arrange a comfortable ride to and from the airport.",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=900&q=85",
    link: "/airport-transfers",
  },
  {
    id: 8,
    mode: "train",
    title: "Trains",
    description: "Explore India by rail and plan your next journey.",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=900&q=85",
    link: "/trains",
  },
//   {
//     id: 5,
//     title: "Luggage",
//     description: "Get ready for every adventure with your travel essentials.",
//     image:
//       "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
//     link: "/travel-accessories",
//   },
];

function TravelBenefits({ mode = "all" }) {
  const sliderRef = useRef(null);
  const cardsForMode = mode === "all"
    ? travelCards.filter((card) => card.mode)
    : travelCards.filter((card) => card.mode === mode);

  const handleScroll = (direction) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction * sliderRef.current.clientWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="mx-auto mb-3 w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">

      {/* SECTION HEADING */}
<div className="mb-7">

  <span className="mb-2 inline-flex items-center gap-2 rounded-2xl bg-orange-50 border
   border-orange-500 px-3 py-2 text-xs font-bold uppercase text-[#F28A32]">
    <Star size={14} fill="#F28A32" />
    Discover the world with us
  </span>

  <h2 className=" text-xl font-bold text-blue-900 sm:text-2xl">
    Travel Better with VNEX Holidays
  </h2>

</div>      {/* CARDS SLIDER */}
      <div className="relative">
      <div
        ref={sliderRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {cardsForMode.map((card) => (
          <article
            key={card.id}
            className="group relative flex h-[430px] min-w-[85%] snap-start flex-col overflow-hidden rounded-[30px] border border-slate-100
             bg-white px-5 pt-7  transition-all duration-300 hover:-translate-y-1 
             hover:shadow-[0_14px_32px_rgba(16,45,82,0.18)] sm:min-w-[48%] sm:px-7
             lg:min-w-[calc((100%-32px)/3)]"
          >
            {/* CARD CONTENT */}
            <div className="relative z-10 text-center ">
              <h3 className="text-xl font-bold tracking-tight text-[#102D52] sm:text-2xl">
                {card.title}
              </h3>

              <p className="mx-auto mt-3 max-w-[350px] text-sm leading-6 text-[#26354B]">
                {card.description}
              </p>
            </div>

            {/* CARD IMAGE */}
            <div className="flex flex-1 items-center justify-center overflow-hidden py-4">
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                className="h-full max-h-[245px] w-full object-contain rounded-4xl transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            {/* ARROW BUTTON */}
            <button
              type="button"
              onClick={() => {
                window.location.href = card.link;
              }}
              aria-label={`Explore ${card.title}`}
              className="absolute bottom-6 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#102D52] text-white shadow-lg transition-all duration-300 hover:rotate-[-35deg] hover:bg-[#F28A32]"
            >
              <ArrowRight size={21} />
            </button>
          </article>
        ))}
      </div>

      <button
        type="button"
        onClick={() => handleScroll(-1)}
        aria-label="Previous cards"
        className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-[#102D52] shadow-md transition hover:bg-[#102D52] hover:text-white sm:left-3"
      >
        <ArrowRight className="rotate-180" size={18} />
      </button>

      <button
        type="button"
        onClick={() => handleScroll(1)}
        aria-label="Next cards"
        className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-[#102D52] shadow-md transition hover:bg-[#102D52] hover:text-white sm:right-3"
      >
        <ArrowRight size={18} />
      </button>
      </div>

    </section>
  );
}

export default TravelBenefits;
