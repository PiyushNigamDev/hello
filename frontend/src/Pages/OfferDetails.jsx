
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CarFront,
  CheckCircle2,
  Clock3,
  Headphones,
  Hotel,
  MapPin,
  Plane,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  TrainFront,
} from "lucide-react";
import { Link } from "react-router-dom";
const OfferDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get the selected offer from the previous page
  const selectedOffer = location.state?.offer;

  // Use different possible property names to support your offer card data
  const offer = {
    title:
      selectedOffer?.title ||
      selectedOffer?.name ||
      "Exclusive Travel Offer",

    category: selectedOffer?.category || "Travel Offer",

    subtitle:
      selectedOffer?.subtitle ||
      selectedOffer?.description ||
      "Discover amazing travel experiences with VNEX Holidays.",

    image:
      selectedOffer?.image ||
      selectedOffer?.img ||
      selectedOffer?.imageUrl ||
      "",

    discount: selectedOffer?.discount || "Special Offer",

    validity: selectedOffer?.validity || "Limited period offer",

    location: selectedOffer?.location || "Explore India",

    price: selectedOffer?.price || "",

    mrp: selectedOffer?.mrp || "",
  };

  const category = offer.category.toLowerCase();

  const getCategoryIcon = () => {
    if (category.includes("flight")) return Plane;
    if (category.includes("hotel") || category.includes("villa")) return Hotel;
    if (category.includes("cab") || category.includes("car")) return CarFront;
    if (category.includes("train")) return TrainFront;
    return Sparkles;
  };

  const CategoryIcon = getCategoryIcon();

  const benefits = [
    {
      icon: Tag,
      title: "Exclusive Offers",
      description: "Enjoy attractive deals on selected travel bookings.",
    },
    {
      icon: ShieldCheck,
      title: "Trusted Booking",
      description: "Book your travel with the VNEX Holidays experience.",
    },
    {
      icon: Headphones,
      title: "Booking Assistance",
      description: "Get assistance with your travel booking queries.",
    },
  ];

  const includedItems = [
    "Access to the selected promotional offer.",
    "Offer details and applicable booking information.",
    "Booking assistance from VNEX Holidays.",
    "A convenient travel booking experience.",
  ];
const handleBooking = () => {
  navigate("/hotels-list");
};

  return (
    <div className="min-h-screen bg-white">

      {/* TOP NAVIGATION */}
      {/* <div className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-4 sm:px-6">

          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm font-bold text-[#102D52] transition hover:text-[#F28A32]"
          >
            <ArrowLeft size={19} />
            Back to Offers
          </button>

          <div className="flex items-center gap-2 text-sm font-extrabold text-[#102D52]">
            <Sparkles size={18} className="text-[#F28A32]" />
            VNEX <span className="text-[#F28A32]">HOLIDAYS</span>
          </div>

        </div>
      </div> */}

      {/* BREADCRUMB */}
      <div className="mx-auto max-w-[1200px] px-4 pt-5 sm:px-6">
        <p className="text-xs  text-gray-400">
         <Link to="/">Home</Link>  <span className="mx-2">/</span>
         <Link to="/">Offers</Link>  <span className="mx-2">/</span>
          <span className="font-bold text-[#102D52]">
            Offer Details
          </span>
        </p>
      </div>

      {/* MAIN OFFER SECTION */}
      <section className="mx-auto max-w-[1200px] px-4 py-5 sm:px-6 sm:py-5">

        <div className="grid items-start gap-8 lg:grid-cols-[1.45fr_0.85fr]">

          {/* LEFT SIDE */}
          <div>

            {/* OFFER IMAGE */}
            <div className="group relative h-[260px] overflow-hidden rounded-3xl bg-gradient-to-br from-[#102D52] to-[#31577F] sm:h-[390px]">

              {offer.image ? (
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Sparkles size={90} className="text-white/40" />
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#06172C]/85 via-transparent to-black/10" />

              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#102D52] shadow-lg">
                <Tag size={15} className="text-[#F28A32]" />
                {offer.category}
              </div>

              <div className="absolute bottom-6 left-5 right-5 sm:bottom-8 sm:left-8">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F28A32] px-4 py-2 text-sm
                 font-bold text-white">
                  <Sparkles size={15} />
                  {offer.discount}
                </div>

                <h1 className="max-w-2xl text-xl font-bold leading-tight text-white sm:text-4xl">
                  {offer.title}
                </h1>

                <p className="mt-3 flex items-center gap-2 text-sm font-medium text-white/90">
                  <MapPin size={17} />
                  {offer.location}
                </p>
              </div>
            </div>

            {/* OFFER DESCRIPTION */}
            <div className="mt-8">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-7 w-1.5 rounded-full bg-[#F28A32]" />
                <h2 className="text-xl font-bold text-[#102D52]">
                  About This Offer
                </h2>
              </div>

              <p className="text-sm leading-7 text-gray-600 sm:text-base">
                {offer.subtitle}
              </p>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Explore this special travel offer from VNEX Holidays.
                Review the offer details, check the applicable conditions,
                and continue to the booking section to explore your travel
                options.
              </p>
            </div>

            {/* WHAT YOU GET */}
            <div className="mt-9 rounded-3xl border border-gray-100 bg-[#F8FAFC] p-5 sm:p-7">
              <h2 className="mb-5 text-xl font-bold text-[#102D52]">
                What You Get
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                {includedItems.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-green-600"
                    />
                    <p className="text-sm font-medium leading-6 text-gray-600">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* WHY VNEX */}
            <div className="mt-9">
              <h2 className="mb-5 text-lg font-bold text-[#102D52]">
                Why Book With VNEX Holidays?
              </h2>

              <div className="grid gap-4 sm:grid-cols-3">
                {benefits.map((item, index) => {
                  const BenefitIcon = item.icon;

                  return (
                    <div
                      key={index}
                      className="rounded-2xl border border-gray-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg"
                    >
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-[#F28A32]">
                        <BenefitIcon size={23} />
                      </div>

                      <h3 className="mb-2 font-extrabold text-[#102D52]">
                        {item.title}
                      </h3>

                      <p className="text-xs leading-6 text-gray-500">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* RIGHT BOOKING CARD */}
          <aside className="lg:sticky lg:top-6">

            <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-[0_10px_45px_rgba(16,45,82,0.10)]">

              <div className="bg-[#102D52] p-6 text-white">
                <div className="mb-3 flex items-center gap-2 text-xs font-bold text-orange-200">
                  <BadgeCheck size={18} />
                  VNEX EXCLUSIVE OFFER
                </div>

                <h2 className="text-2xl font-black">
                  Grab This Deal!
                </h2>

                <p className="mt-2 text-sm leading-6 text-white/70">
                  Explore the offer and continue to your travel booking.
                </p>
              </div>

              <div className="p-6">

                <div className="rounded-2xl border border-orange-100 bg-orange-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Special Offer
                  </p>

                  <p className="mt-2 text-2xl font-bold text-[#F28A32]">
                    {offer.discount}
                  </p>
                </div>

                {(offer.price || offer.mrp) && (
                  <div className="mt-5 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-gray-400">
                        Offer Price
                      </p>
                      <p className="text-2xl font-black text-[#102D52]">
                        {offer.price || "View booking"}
                      </p>
                    </div>

                    {offer.mrp && (
                      <div className="text-right">
                        <p className="text-xs font-semibold text-gray-400">
                          MRP
                        </p>
                        <p className="text-lg font-bold text-gray-400 line-through">
                          {offer.mrp}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="my-6 space-y-4 border-y border-dashed border-gray-200 py-5">

                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-sm font-semibold text-gray-500">
                      <CalendarDays size={18} className="text-[#F28A32]" />
                      Offer Validity
                    </span>

                    <span className="text-right text-sm font-bold text-[#102D52]">
                      {offer.validity}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-sm font-semibold text-gray-500">
                      <CategoryIcon size={18} className="text-[#F28A32]" />
                      Category
                    </span>

                    <span className="text-sm font-bold text-[#102D52]">
                      {offer.category}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-sm font-semibold text-gray-500">
                      <Clock3 size={18} className="text-[#F28A32]" />
                      Booking
                    </span>

                    <span className="text-sm font-bold text-[#102D52]">
                      Subject to availability
                    </span>
                  </div>

                </div>

                <button
                  onClick={handleBooking}
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-orange-500 px-5 py-4 text-sm
                   font-bold cursor-pointer active:scale-90 text-white shadow-lg shadow-orange-200 transition
                    duration-300 hover:bg-[#e87920] active:scale-[0.98]"
                >
                  Explore Booking
                  <ArrowRight size={19} />
                </button>

                <div className="mt-5 flex items-center justify-center gap-2 text-xs font-medium text-gray-400">
                  <ShieldCheck size={16} className="text-green-600" />
                  Travel with confidence
                </div>

              </div>
            </div>

            {/* HELP CARD */}
            <div className="mt-5 flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#102D52]">
                <Headphones size={24} />
              </div>

              <div>
                <h3 className="font-extrabold text-[#102D52]">
                  Need Help?
                </h3>
                <p className="mt-1 text-xs leading-5 text-gray-500">
                  Contact VNEX Holidays for assistance with this offer.
                </p>
              </div>
            </div>

          </aside>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#102D52]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-5 px-4 py-10 text-center sm:px-6 md:flex-row md:text-left">
          <div>
            <p className="mb-2 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-300 md:justify-start">
              <Star size={15} fill="currentColor" />
              Your Journey Starts Here
            </p>

            <h2 className="text-2xl font-black text-white sm:text-3xl">
              Make Your Next Trip Special!
            </h2>

            <p className="mt-2 text-sm text-white/60">
              Discover more travel experiences with VNEX Holidays.
            </p>
          </div>

          <button
            onClick={() => navigate("/search")}
            className="flex shrink-0 items-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-extrabold text-[#102D52] transition hover:bg-orange-50"
          >
            Explore More Offers
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

    </div>
  );
};

export default OfferDetails;
