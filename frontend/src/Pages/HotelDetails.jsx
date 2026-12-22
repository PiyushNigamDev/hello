
import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, MapPin, Star, Heart, Share2,
  Wifi, Utensils, Coffee, CarFront, Waves, Dumbbell,
  ShieldCheck, CalendarDays, Users, BedDouble, Check,
  Clock, ChevronDown, ChevronRight, Info, Tag,
  Tv, Wind, Bath, Sparkles, X
} from "lucide-react";

const HotelDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const hotel = location.state?.hotel;

  const [activeTab, setActiveTab] = useState("overview");
  const [showMore, setShowMore] = useState(false);
  const [isFavourite, setIsFavourite] = useState(false);
  const [roomsOnly, setRoomsOnly] = useState(false);
  const [suitesOnly, setSuitesOnly] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomCount, setRoomCount] = useState(1);
  const [selectedRooms, setSelectedRooms] = useState({});
  const [showOccupancy, setShowOccupancy] = useState(false);

  const images = useMemo(() => {
    if (hotel?.images?.length) return hotel.images;
    return hotel?.image ? [hotel.image] : [];
  }, [hotel]);

  const amenities = hotel?.amenities || [
    "Free Wi-Fi",
    "Restaurant",
    "Parking",
    "Room Service",
    "Air Conditioning",
    "Family Rooms",
    "24-hour Front Desk",
    "Daily Housekeeping",
    "Breakfast",
  ];

  const highlights = [
    { title: "Kitchen facilities", detail: "Electric kettle", icon: Coffee },
    { title: "Exceptional breakfast", detail: "Breakfast options available", icon: Utensils },
    { title: "Free Wi-Fi", detail: "Stay connected", icon: Wifi },
  ];

  const facilityIcons = {
    "Free Wi-Fi": Wifi,
    "Restaurant": Utensils,
    "Parking": CarFront,
    "Room Service": Coffee,
    "Air Conditioning": Wind,
    "Swimming Pool": Waves,
    "Gym": Dumbbell,
    "Family Rooms": Users,
    "Breakfast": Coffee,
    "Daily Housekeeping": Sparkles,
    "24-hour Front Desk": Clock,
    "TV": Tv,
    "Bath": Bath,
  };

  const roomOptions = hotel?.rooms?.length
    ? hotel.rooms.map((room, index) => ({
        ...room,
        id: room.id || room._id || room.roomName || room.name || `room-${index}`,
        name: room.name || room.roomName || room.roomType || `Room ${index + 1}`,
        price: room.price ?? room.pricePerNight ?? 0,
        mrp: room.mrp ?? room.discountPrice ?? 0,
        features: room.features || room.amenities || [],
      }))
    : [
        {
          id: "standard",
          name: "Standard Room",
          size: "Comfortable room",
          beds: "1 double bed",
          price: hotel?.price || 0,
          mrp: hotel?.mrp || 0,
          features: ["Air conditioning", "Free Wi-Fi", "Private bathroom"],
          cancellation: "Cancellation policy to be confirmed",
          breakfast: "Breakfast details to be confirmed",
        },
      ];

  const hotelPrice = Number(String(hotel?.price || 0).replace(/[^\d.]/g, ""));
  const hotelMrp = Number(String(hotel?.mrp || 0).replace(/[^\d.]/g, ""));
  const rating = hotel?.rating || "New";
  const reviewCount = hotel?.reviews || 0;

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${hotel?.name || ""}, ${hotel?.location || ""}`
  )}`;

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "availability", label: "Info & Prices" },
    { id: "facilities", label: "Facilities" },
    { id: "rules", label: "House rules" },
    { id: "legal", label: "Important & legal info" },
    { id: "reviews", label: `Guest reviews (${reviewCount})` },
  ];

  const scrollToSection = (id) => {
    setActiveTab(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

const handleReserve = () => {
  if (!checkIn || !checkOut) {
    alert("Please select check-in and check-out dates.");
    scrollToSection("availability");
    return;
  }

  if (new Date(checkOut) <= new Date(checkIn)) {
    alert("Check-out date must be after check-in date.");
    return;
  }

  const selected = Object.entries(selectedRooms)
    .filter(([, quantity]) => Number(quantity) > 0)
    .map(([roomId, quantity]) => ({
      roomId,
      quantity: Number(quantity),
    }));

  if (selected.length === 0) {
    alert("Please select at least one room.");
    return;
  }

  const totalSelectedRooms = selected.reduce(
    (total, room) => total + room.quantity,
    0
  );

  if (totalSelectedRooms !== Number(roomCount)) {
    alert("Please select the correct number of rooms.");
    return;
  }

  const bookingUrl = new URLSearchParams({
    hotelId: String(hotel._id || hotel.hotelID || hotel.slug),
    checkIn,
    checkOut,
    adults: String(adults),
    children: String(children),
    roomCount: String(roomCount),
    selectedRooms: JSON.stringify(selected),
  });

  navigate(`/hotel-bookings?${bookingUrl.toString()}`, {
    state: {
      hotel,
      selectedRooms: selected,
      bookingDetails: {
        checkIn,
        checkOut,
        adults,
        children,
        roomCount,
      },
    },
  });
};

  const updateRoomQuantity = (roomId, quantity) => {
    setSelectedRooms((prev) => ({
      ...prev,
      [roomId]: Number(quantity),
    }));
  };

  if (!hotel) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
        <BedDouble size={55} className="mb-4 text-orange-500" />
        <h2 className="text-2xl font-black text-[#102D52]">
          Hotel Details Not Found
        </h2>
        <p className="mt-2 text-gray-500">
          Please select a hotel from the listing page.
        </p>
        <button
          onClick={() => navigate("/hotels-list")}
          className="mt-6 rounded-lg bg-[#102D52] px-6 py-3 font-bold text-white hover:bg-orange-500"
        >
          Browse Hotels
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen   bg-white text-[#222]">
      <div className="mx-auto container  max-w-[1200px] px-4 sm:px-6 lg:px-8">

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate(-1)}
          className="mt-3 cursor-pointer flex items-center gap-2 text-sm  text-[#0066CC] hover:underline"
        >
          <ArrowLeft size={14} />
          Back to search results
        </button>

        {/* TOP TABS */}
        <div className="sticky top-0 z-30 -mx-4 overflow-x-auto border-b border-gray-200 bg-white px-4 sm:mx-0 sm:px-0">
          <div className="flex min-w-max items-center justify-between gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollToSection(tab.id)}
                className={`border-b-[3px] px-4 py-5 text-sm font-medium transition ${
                  activeTab === tab.id
                    ? "border-[#0071CE] text-[#0071CE]"
                    : "border-transparent text-gray-700 hover:text-[#0071CE]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* HOTEL HEADER */}
        <section id="overview" className="scroll-mt-24 pt-5">
          <div className="flex flex-col justify-between gap-5 lg:flex-row">
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="rounded bg-[#0057A8] px-2 py-1 text-[10px] font-medium text-white">
                  VNEX Recommended
                </span>
                <span className="flex items-center gap-0.5 text-[#E7A900]">
                  {Array.from({ length: Math.min(Number(hotel.stars) || 0, 5) }).map((_, i) => (
                    <Star key={i} size={17} fill="currentColor" />
                  ))}
                </span>
                {hotel.category && (
                  <span className="text-xs font-semibold text-gray-500">
                    {hotel.category}
                  </span>
                )}
              </div>

              <h1 className="text-2xl font-bold leading-tight text-[#222] sm:text-3xl">
                {hotel.name}
              </h1>

              <div className="mt-3 flex items-start gap-2 text-sm leading-6 text-gray-700">
                <MapPin size={19} className="mt-0.5 shrink-0 text-[#0071CE]" />
                <div>
                  <p>{hotel.address || hotel.location}</p>
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#0071CE] hover:underline"
                  >
                    Excellent location – show map
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-start gap-3 lg:justify-end">
              <button
                onClick={() => setIsFavourite(!isFavourite)}
                className="rounded-lg border border-gray-200 p-1 text-[#0071CE] hover:bg-blue-50"
                aria-label="Add to favourites cursor-pointer"
              >
                <Heart
                  size={20}
                  fill={isFavourite ? "#E85D75" : "none"}
                  color={isFavourite ? "#E85D75" : "currentColor"}
                />
              </button>

              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: hotel.name,
                      url: window.location.href,
                    });
                  } else {
                    navigator.clipboard?.writeText(window.location.href);
                    alert("Hotel link copied!");
                  }
                }}
                className="rounded-lg border border-gray-200 p-1 cursor-pointer  text-[#0071CE] hover:bg-blue-50"
                aria-label="Share hotel"
              >
                <Share2 size={20} />
              </button>

              <button
                onClick={() => scrollToSection("availability")}
                className="rounded-lg bg-[#0071CE] px-4 py-1 font-medium text-white cursor-pointer hover:bg-[#0057A8]"
              >
                Reserve
              </button>
            </div>
          </div>

          {/* PHOTO GALLERY + REVIEW SIDEBAR */}
         <div
  className={`grid w-full gap-2 overflow-hidden rounded-xl ${
    images.length === 1
      ? "grid-cols-1"
      : images.length === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-4"
  }`}
>
  {images.map((image, index) => (
    <div
      key={index}
      className={`relative overflow-hidden rounded-lg ${
        images.length === 1
          ? "h-[300px] sm:h-[450px]"
          : images.length === 2
          ? "h-[250px] sm:h-[400px]"
          : index === 0
          ? "h-[300px] sm:col-span-2 sm:row-span-2 sm:h-[410px]"
          : "hidden h-[200px] sm:block"
      }`}
    >
      <img
        src={image}
        alt={`${hotel.name} - Photo ${index + 1}`}
        className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
        loading="lazy"
      />
    </div>
  ))}
</div>
        </section>

        {/* PROPERTY HIGHLIGHTS */}
        <section className="mt-8">
          <h2 className="mb-5 text-xl font-bold">
            Property highlights
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3 rounded-xl border border-gray-200 p-4"
                >
                  <div className="rounded-full bg-gray-100 p-3">
                    <Icon size={22} />
                  </div>
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-gray-500">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        

        {/* ABOUT PROPERTY */}
        <section className="mt-9 grid grid-cols-1 gap-7 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="mb-4 text-xl font-bold">
              About this property
            </h2>

            <div className="relative">
              <div className={`${showMore ? "" : "max-h-[190px] overflow-hidden"} text-sm leading-7 text-gray-700`}>
                <p>
                  <strong>Comfortable Accommodation: </strong>
                  {hotel.description ||
                    `${hotel.name} in ${hotel.location} offers a welcoming place to stay with comfortable accommodation and convenient facilities for travellers.`}
                </p>
                <p className="mt-4">
                  <strong>Facilities and Services: </strong>
                  Guests can explore the available facilities listed below.
                  Please confirm specific services and inclusions with the
                  property before booking.
                </p>
                <p className="mt-4">
                  <strong>Location: </strong>
                  The property is located in {hotel.location}, making it a
                  convenient base for exploring the surrounding area.
                </p>
              </div>

              {!showMore && (
                <div className="pointer-events-none absolute bottom-0 h-14 w-full bg-gradient-to-t from-white to-transparent" />
              )}
            </div>

            <button
              onClick={() => setShowMore(!showMore)}
              className="mt-3 rounded-md border border-[#0071CE] px-4 py-2 text-sm font-semibold text-[#0071CE] hover:bg-blue-50"
            >
              {showMore ? "Show less" : "Show me more"}
            </button>

            {/* FACILITIES */}
            <div id="facilities" className="scroll-mt-24 pt-8">
              <h3 className="mb-5 text-xl font-bold">
                Most popular facilities
              </h3>

              <div className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-3">
                {amenities.map((amenity, index) => {
                  const Icon = facilityIcons[amenity] || Check;
                  return (
                    <div key={`${amenity}-${index}`} className="flex items-center gap-3 text-sm text-gray-700">
                      <Icon size={22} className="shrink-0 text-green-700" />
                      <span>{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* DISCOUNT PANEL */}
          <aside className="lg:col-span-4">
            <div className="rounded-xl border border-gray-200 p-5 lg:mt-10">
              <div className="flex items-center gap-3">
                <Tag size={22} className="text-orange-500" />
                <div>
                  <p className="font-bold">VNEX Holiday offers</p>
                  <p className="text-sm text-gray-500">
                    Check available offers during booking
                  </p>
                </div>
              </div>
              <div className="my-5 border-t border-gray-200" />
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <ShieldCheck size={19} className="text-green-700" />
                Secure booking process
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                <Check size={19} className="text-green-700" />
                View room options before continuing
              </div>
            </div>
          </aside>
        </section>

        {/* AVAILABILITY */}
        <section id="availability" className="scroll-mt-24 mt-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h2 className="text-2xl font-bold">Availability</h2>
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-bold text-[#0071CE]"
            >
              <Tag size={17} /> View property location
            </a>
          </div>

          {/* SEARCH BAR */}
          <div className="mt-5 grid grid-cols-1 gap-2 rounded-xl border-2 border-[#F0B900] bg-white p-2 md:grid-cols-12">
            <label className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 md:col-span-3">
              <CalendarDays className="shrink-0 text-gray-500" size={21} />
              <div className="min-w-0 flex-1">
                <span className="block text-xs text-gray-500">Check-in</span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold outline-none"
                />
              </div>
            </label>

            <label className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 md:col-span-3">
              <CalendarDays className="shrink-0 text-gray-500" size={21} />
              <div className="min-w-0 flex-1">
                <span className="block text-xs text-gray-500">Check-out</span>
                <input
                  type="date"
                  min={checkIn || undefined}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold outline-none"
                />
              </div>
            </label>

            <div className="relative md:col-span-3">
              <button
                onClick={() => setShowOccupancy(!showOccupancy)}
                className="flex h-full w-full items-center gap-3 rounded-lg border border-gray-200 p-3 text-left"
              >
                <Users className="shrink-0 text-gray-500" size={21} />
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-gray-500">Occupancy</span>
                  <span className="block truncate text-sm font-semibold">
                    {adults} adults · {children} children · {roomCount} room
                  </span>
                </span>
                <ChevronDown size={17} />
              </button>

              {showOccupancy && (
                <div className="absolute right-0 top-full z-20 mt-2 w-full min-w-[260px] rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
                  {[
                    { label: "Adults", value: adults, set: setAdults, min: 1 },
                    { label: "Children", value: children, set: setChildren, min: 0 },
                    { label: "Rooms", value: roomCount, set: setRoomCount, min: 1 },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-3">
                      <span className="font-semibold">{item.label}</span>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => item.set(Math.max(item.min, item.value - 1))}
                          className="h-8 w-8 rounded border border-gray-300"
                        >
                          −
                        </button>
                        <span className="w-5 text-center">{item.value}</span>
                        <button
                          onClick={() => item.set(item.value + 1)}
                          className="h-8 w-8 rounded border border-gray-300"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={() => setShowOccupancy(false)}
                    className="mt-2 w-full rounded-lg bg-blue-900 py-2 font-bold text-white"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => scrollToSection("availability")}
              className="rounded-lg bg-[#0071CE] px-5 py-3 font-medium cursor-pointer active:scale-90 
              duration-200 text-white hover:bg-[#0057A8] md:col-span-3"
            >
              Change search
            </button>
          </div>

          {/* FILTERS */}
          <div className="mt-6">
            <p className="mb-3 font-bold">Filter by:</p>
            <div className="flex flex-wrap gap-5 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={roomsOnly}
                  onChange={(e) => {
                    setRoomsOnly(e.target.checked);
                    if (e.target.checked) setSuitesOnly(false);
                  }}
                  className="h-5 w-5 accent-[#0071CE]"
                />
                Rooms
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={suitesOnly}
                  onChange={(e) => {
                    setSuitesOnly(e.target.checked);
                    if (e.target.checked) setRoomsOnly(false);
                  }}
                  className="h-5 w-5 accent-[#0071CE]"
                />
                Suites
              </label>
            </div>
          </div>

          {/* ROOM TABLE */}
          <div className="mt-5 overflow-x-auto rounded-t-lg border border-gray-200">
            <table className="w-full min-w-[900px] border-collapse text-sm">
              <thead>
                <tr className="bg-[#4D78AC] text-left text-white">
                  <th className="p-3">Room type</th>
                  <th className="p-3">Today's price</th>
                  <th className="p-3">Your choices</th>
                  <th className="p-3">Choose</th>
                  <th className="p-3">Reserve</th>
                </tr>
              </thead>

              <tbody>
                {roomOptions
                  .filter((room) => {
                    if (roomsOnly) return !String(room.name).toLowerCase().includes("suite");
                    if (suitesOnly) return String(room.name).toLowerCase().includes("suite");
                    return true;
                  })
                  .map((room) => {
                    const price = Number(String(room.price || 0).replace(/[^\d.]/g, ""));
                    const mrp = Number(String(room.mrp || 0).replace(/[^\d.]/g, ""));

                    return (
                      <tr key={room.id || room.name} className="border-b-2 border-[#75B9E9] align-top">
                        <td className="w-[29%] p-4">
                          <p className="text-base font-bold text-[#0071CE] underline">
                            {room.name}
                          </p>
                          <p className="mt-3 flex items-center gap-2 text-gray-600">
                            <BedDouble size={17} />
                            {room.size || "Room"}
                          </p>
                          <p className="mt-3 text-gray-700">
                            {room.beds || "Bed details available on request"}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {(room.features || ["Air conditioning", "Private bathroom", "Free Wi-Fi"]).map((feature) => (
                              <span key={feature} className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-700">
                                {feature}
                              </span>
                            ))}
                          </div>
                        </td>

                        <td className="w-[16%] p-4">
                          {mrp > price && (
                            <p className="text-xs text-red-600 line-through">
                              ₹{mrp.toLocaleString("en-IN")}
                            </p>
                          )}
                          <p className="mt-1 text-lg font-extrabold">
                            {price ? `₹${price.toLocaleString("en-IN")}` : "Price on request"}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            Price details to be confirmed
                          </p>
                          {mrp > price && (
                            <span className="mt-2 inline-block rounded bg-green-700 px-2 py-1 text-xs font-bold text-white">
                              Special price
                            </span>
                          )}
                        </td>

                        <td className="w-[29%] p-4">
                          <div className="space-y-3 text-sm">
                            <p className="flex items-center gap-2">
                              <Users size={17} />
                              Guests: {adults + children}
                            </p>
                            <p className="flex items-center gap-2">
                              <Coffee size={17} />
                              {room.breakfast || "Breakfast details to be confirmed"}
                            </p>
                            <p className="flex items-center gap-2 text-green-700">
                              <Check size={17} />
                              {room.cancellation || "Cancellation terms to be confirmed"}
                            </p>
                            <p className="flex items-center gap-2 text-green-700">
                              <ShieldCheck size={17} />
                              Booking conditions shown before confirmation
                            </p>
                          </div>
                        </td>

                        <td className="w-[10%] p-4">
                          <select
                            value={selectedRooms[room.id || room.name] || 0}
                            onChange={(e) => updateRoomQuantity(room.id || room.name, e.target.value)}
                            className="w-full rounded border border-gray-300 p-2"
                            aria-label={`Select quantity for ${room.name}`}
                          >
                            {Array.from({ length: 6 }, (_, i) => (
                              <option key={i} value={i}>{i}</option>
                            ))}
                          </select>
                        </td>

                        <td className="w-[16%] p-4">
                          <button
                            onClick={() => {
                              updateRoomQuantity(room.id || room.name, Math.max(1, selectedRooms[room.id || room.name] || 1));
                              handleReserve();
                            }}
                            className="w-full rounded-lg bg-[#0071CE] px-4 py-3 font-bold text-white hover:bg-[#0057A8]"
                          >
                            Reserve
                          </button>
                          <p className="mt-3 text-xs text-gray-600">
                            <Check size={13} className="mr-1 inline text-green-700" />
                            Continue to booking
                          </p>
                        </td>
                      </tr>
                    );
                  })}

                {roomOptions.filter((room) => {
                  if (roomsOnly) return !String(room.name).toLowerCase().includes("suite");
                  if (suitesOnly) return String(room.name).toLowerCase().includes("suite");
                  return true;
                }).length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-gray-500">
                      No room types match this filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-3 flex items-start gap-2 text-xs text-gray-500">
            <Info size={15} className="mt-0.5 shrink-0" />
            Room prices, availability, taxes, meals and cancellation terms must
            be confirmed with the hotel or booking provider before payment.
          </p>
        </section>

        {/* HOUSE RULES */}
        <section id="rules" className="scroll-mt-24 mt-12 border-t border-gray-200 pt-8">
          <h2 className="mb-5 text-xl font-bold">House rules</h2>
          <p className="text-sm leading-7 text-gray-600">
            House rules may vary by property. Please confirm check-in time,
            check-out time, child policies, pets policy and smoking rules
            directly with the property before completing your reservation.
          </p>
        </section>

        {/* IMPORTANT & LEGAL */}
        <section id="legal" className="scroll-mt-24 mt-10 border-t border-gray-200 pt-8">
          <h2 className="mb-5 text-xl font-bold">
            Important & legal info
          </h2>
          <div className="rounded-xl bg-gray-50 p-5 text-sm leading-7 text-gray-600">
            The final booking price may include taxes, service charges and
            property-specific fees. Review the booking summary, payment
            conditions and cancellation policy before confirming.
          </div>
        </section>

        {/* GUEST REVIEWS */}
        <section id="reviews" className="scroll-mt-24 mt-10 border-t border-gray-200 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold">Guest reviews</h2>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">
                {reviewCount} reviews
              </span>
              <span className="rounded-lg bg-[#003B7A] px-3 py-2 font-extrabold text-white">
                {rating}
              </span>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-gray-200 p-5">
            <p className="font-bold">Guest feedback</p>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              {hotel.reviewSummary ||
                "Guest review information will be displayed here when connected to verified review data."}
            </p>
          </div>
        </section>

        {/* BOTTOM RESERVE BAR */}
        <div className="sticky bottom-0 z-20 mt-10 flex flex-col items-center justify-between gap-3 border-t border-gray-200 bg-white/95 py-4 backdrop-blur sm:flex-row">
          <div>
            <p className="font-bold text-[#102D52]">{hotel.name}</p>
            <p className="text-sm text-gray-500">
              {hotelPrice
                ? `Starting from ₹${hotelPrice.toLocaleString("en-IN")}`
                : "Check room prices and availability"}
            </p>
          </div>
          <button
            onClick={() => scrollToSection("availability")}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0071CE] px-4 py-2 font-medium active:scale-90
            duration-200 cursor-pointer

             text-white hover:bg-[#0057A8] sm:w-auto"
          >
            Check availability
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </div>
  );
};

export default HotelDetails;
