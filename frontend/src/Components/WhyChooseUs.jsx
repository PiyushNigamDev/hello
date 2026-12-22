
import React from "react";

import {
  Star,
  ShieldCheck,
  Wallet,
  Headphones,
  MapPinned,
  Hotel,
  Heart,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const reasons = [
  {
    id: 1,
    number: "01",
    title: "Trusted Travel Partner",
    description:
      "Travel with confidence. VNEX Holidays makes your travel planning simple, comfortable and reliable.",
    icon: ShieldCheck,
  },
  {
    id: 2,
    number: "02",
    title: "Amazing Travel Deals",
    description:
      "Discover exciting offers and great value on flights, hotels, villas and holiday packages.",
    icon: Wallet,
  },
  {
    id: 3,
    number: "03",
    title: "Wide Travel Choices",
    description:
      "Explore flights, hotels, villas, holiday packages, trains and cabs in one convenient place.",
    icon: MapPinned,
  },
  {
    id: 4,
    number: "04",
    title: "Comfortable Stays",
    description:
      "Find wonderful hotels and beautiful villas for relaxing and memorable journeys.",
    icon: Hotel,
  },
  {
    id: 5,
    number: "05",
    title: "Customer Support",
    description:
      "Get assistance with your travel planning and booking-related questions.",
    icon: Headphones,
  },
  {
    id: 6,
    number: "06",
    title: "Memorable Experiences",
    description:
      "Make every journey special with thoughtfully selected travel experiences.",
    icon: Heart,
  },
];

function WhyChooseUs() {
  const openDetails = (id) => {
    window.location.href = `/why-choose-us?point=${id}`;
  };

  return (
    <section className="mx-auto mb-14 w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">

      {/* SECTION HEADING */}
      <div className="mb-8">

        <span className="inline-flex items-center gap-2 rounded-2xl border border-orange-500 px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#F28A32]">
          <Star size={14} fill="#F28A32" />
          The VNEX Difference
        </span>

        <h2 className="mt-4 text-2xl font-black text-blue-900 sm:text-3xl lg:text-4xl">
          Why Choose VNEX Holidays?
        </h2>

        <div className="mt-3 flex items-center gap-2">
          <div className="h-1.5 w-16 rounded-full bg-[#F28A32]"></div>
          <div className="h-1.5 w-5 rounded-full bg-orange-200"></div>
          <div className="h-1.5 w-2 rounded-full bg-orange-100"></div>
        </div>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
          Your journey deserves the best. Discover why VNEX Holidays
          makes travel planning convenient, comfortable and memorable.
        </p>
      </div>

      {/* SIX BENEFIT CARDS */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

        {reasons.map((reason) => {
          const ReasonIcon = reason.icon;

          return (
            <div
              key={reason.id}
              className="group relative flex min-h-[265px] flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl"
            >

              {/* BACKGROUND NUMBER */}
              <span className="absolute right-5 top-4 text-6xl font-black text-gray-50 transition-colors duration-300 group-hover:text-orange-50">
                {reason.number}
              </span>

              {/* ICON */}
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-[#F28A32] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#F28A32] group-hover:text-white">
                <ReasonIcon size={28} />
              </div>

              {/* TITLE */}
              <h3 className="relative mt-6 text-xl font-black text-[#102D52]">
                {reason.title}
              </h3>

              {/* ORANGE LINE */}
              <div className="mt-3 h-1 w-12 rounded-full bg-[#F28A32] transition-all duration-300 group-hover:w-20"></div>

              {/* DESCRIPTION */}
              <p className="mt-4 text-sm leading-7 text-gray-500">
                {reason.description}
              </p>

              {/* FOOTER */}
              <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4 mt-5">

                <span className="text-xs font-extrabold uppercase tracking-wider text-[#F28A32]">
                  Explore Benefit
                </span>

                <button
                  type="button"
                  onClick={() => openDetails(reason.id)}
                  aria-label={`Explore ${reason.title}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#102D52] text-white transition-all duration-300 hover:rotate-[-35deg] hover:bg-[#F28A32]"
                >
                  <ArrowRight size={18} />
                </button>

              </div>

            </div>
          );
        })}

      </div>
    </section>
  );
}

export default WhyChooseUs;
