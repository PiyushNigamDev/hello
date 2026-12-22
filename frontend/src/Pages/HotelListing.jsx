
import React, { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Star,
  Wifi,
  Waves,
  Utensils,
  CarFront,
  Dumbbell,
  Heart,
  ArrowUpDown,
  X,
  ChevronDown,
  Hotel,
  Building2,
  Castle,
  Trees,
  CheckCircle2,
  CalendarDays,
  Users,
  Minus,
  Plus,
} from "lucide-react";
import {  ArrowRight } from "lucide-react";
// Sample hotel data. Replace this with your API data later.
const hotels = [
  {
    id: 1,
    name: "The Grand Palace",
    location: "Jaipur, Rajasthan",
    category: "Luxury Hotels",
    type: "Hotel",
    stars: 5,
    rating: 4.9,
    reviews: 2450,
    ratingText: "Wonderful",
    price: 5999,
    mrp: 8999,
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
    amenities: ["Free Wi-Fi", "Swimming Pool", "Restaurant", "Parking", "Gym"],
    description: "Experience royal hospitality and premium comfort.",
  },
  {
    id: 2,
    name: "Ocean Pearl Resort",
    location: "North Goa, Goa",
    category: "Resorts",
    type: "Resort",
    stars: 5,
    rating: 4.8,
    reviews: 1820,
    ratingText: "Excellent",
    price: 7499,
    mrp: 9999,
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=85",
    amenities: ["Free Wi-Fi", "Swimming Pool", "Restaurant", "Parking"],
    description: "A relaxing beachside escape for your holidays.",
  },
  {
    id: 3,
    name: "Mountain View Retreat",
    location: "Manali, Himachal Pradesh",
    category: "Budget Hotels",
    type: "Hotel",
    stars: 4,
    rating: 4.5,
    reviews: 950,
    ratingText: "Excellent",
    price: 2999,
    mrp: 4499,
    image:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1000&q=85",
    amenities: ["Free Wi-Fi", "Restaurant", "Parking"],
    description: "Enjoy beautiful mountain views and peaceful stays.",
  },
  {
    id: 4,
    name: "Lake View Heritage Stay",
    location: "Udaipur, Rajasthan",
    category: "Heritage Hotels",
    type: "Hotel",
    stars: 5,
    rating: 4.8,
    reviews: 1360,
    ratingText: "Wonderful",
    price: 6499,
    mrp: 8999,
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=85",
    amenities: ["Free Wi-Fi", "Swimming Pool", "Restaurant", "Parking"],
    description: "Discover traditional charm with modern luxury.",
  },
  {
    id: 5,
    name: "Palm Garden Villa",
    location: "Lonavala, Maharashtra",
    category: "Villas",
    type: "Villa",
    stars: 4,
    rating: 4.6,
    reviews: 780,
    ratingText: "Excellent",
    price: 8999,
    mrp: 11999,
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85",
    amenities: ["Free Wi-Fi", "Swimming Pool", "Parking", "Gym"],
    description: "Enjoy privacy and comfort in a beautiful private villa.",
  },
  {
    id: 6,
    name: "City Comfort Inn",
    location: "New Delhi, India",
    category: "Budget Hotels",
    type: "Hotel",
    stars: 3,
    rating: 4.2,
    reviews: 620,
    ratingText: "Good",
    price: 1999,
    mrp: 2999,
    image:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1000&q=85",
    amenities: ["Free Wi-Fi", "Restaurant", "Parking"],
    description: "Comfortable and convenient accommodation in the city.",
  },
  {
    id: 7,
    name: "Green Valley Resort",
    location: "Munnar, Kerala",
    category: "Resorts",
    type: "Resort",
    stars: 4,
    rating: 4.7,
    reviews: 1100,
    ratingText: "Wonderful",
    price: 4999,
    mrp: 6999,
    image:
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=85",
    amenities: ["Free Wi-Fi", "Restaurant", "Parking", "Gym"],
    description: "A refreshing getaway surrounded by green hills.",
  },
  {
    id: 8,
    name: "Royal Heritage Palace",
    location: "Jodhpur, Rajasthan",
    category: "Heritage Hotels",
    type: "Hotel",
    stars: 5,
    rating: 4.9,
    reviews: 2050,
    ratingText: "Wonderful",
    price: 7999,
    mrp: 10999,
    image:
      "https://images.unsplash.com/photo-1563911302283-d2bc129e7570?auto=format&fit=crop&w=1000&q=85",
    amenities: ["Free Wi-Fi", "Swimming Pool", "Restaurant", "Parking", "Gym"],
    description: "A memorable royal stay in a heritage property.",
  },
];

const categories = [
  { name: "All Hotels", icon: Hotel },
  { name: "Luxury Hotels", icon: Castle },
  { name: "5-Star Hotels", icon: Star },
  { name: "Resorts", icon: Waves },
  { name: "Budget Hotels", icon: Building2 },
  { name: "Villas", icon: Trees },
  { name: "Heritage Hotels", icon: Castle },
];

const propertyTypes = ["Hotel", "Resort", "Villa"];

const facilities = [
  "Free Wi-Fi",
  "Swimming Pool",
  "Restaurant",
  "Parking",
  "Gym",
];

const HotelListing = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialCategory = searchParams.get("category") || "All Hotels";

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState(searchParams.get("country") || "India");
  const [destination, setDestination] = useState(searchParams.get("destination") || "");
  const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
  const [adults, setAdults] = useState(Number(searchParams.get("adults") || 2));
  const [children, setChildren] = useState(Number(searchParams.get("children") || 0));
  const [rooms, setRooms] = useState(Number(searchParams.get("rooms") || 1));
  const [occupancyOpen, setOccupancyOpen] = useState(false);
  const [sortBy, setSortBy] = useState("recommended");
  const [maxPrice, setMaxPrice] = useState(12000);
  const [selectedStars, setSelectedStars] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedFacilities, setSelectedFacilities] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const toggleSelection = (value, list, setList) => {
    setList((previous) =>
      previous.includes(value)
        ? previous.filter((item) => item !== value)
        : [...previous, value]
    );
  };

  const clearFilters = () => {
    setMaxPrice(12000);
    setSelectedStars([]);
    setSelectedTypes([]);
    setSelectedFacilities([]);
    setMinRating(0);
    setSearch("");
    setActiveCategory("All Hotels");
  };

  const filteredHotels = useMemo(() => {
    let result = hotels.filter((hotel) => {
      const matchesCategory =
        activeCategory === "All Hotels" ||
        hotel.category === activeCategory ||
        (activeCategory === "5-Star Hotels" && hotel.stars === 5);

      const matchesSearch =
        hotel.name.toLowerCase().includes(search.toLowerCase()) ||
        hotel.location.toLowerCase().includes(search.toLowerCase());

      const matchesPrice = hotel.price <= maxPrice;

      const matchesStars =
        selectedStars.length === 0 ||
        selectedStars.includes(hotel.stars);

      const matchesType =
        selectedTypes.length === 0 ||
        selectedTypes.includes(hotel.type);

      const matchesFacilities = selectedFacilities.every((facility) =>
        hotel.amenities.includes(facility)
      );

      const matchesRating = hotel.rating >= minRating;

      return (
        matchesCategory &&
        matchesSearch &&
        matchesPrice &&
        matchesStars &&
        matchesType &&
        matchesFacilities &&
        matchesRating
      );
    });

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [
    activeCategory,
    search,
    maxPrice,
    selectedStars,
    selectedTypes,
    selectedFacilities,
    minRating,
    sortBy,
  ]);

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const openHotel = (hotel) => {
    navigate("/hotel-details", {
      state: { hotel },
    });
  };

  // Reusable filter checkbox
  const FilterCheckbox = ({ label, checked, onChange }) => (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-600 hover:text-[#102D52]">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 accent-[#F28A32]"
      />
      {label}
    </label>
  );

  // Sidebar filters
  const FilterSidebar = () => (
    <div className="space-y-4 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">

      <div className="flex items-center justify-between">
        <h2 className="text-sm  text-[#102D52]">
          Filters
        </h2>
        <button
          onClick={clearFilters}
          className="text-xs font-medium cursor-pointer text-[#F28A32] hover:underline"
        >
          Clear All
        </button>
      </div>

      {/* Price */}
      <div className="border-b border-gray-100 pb-3">
        <h3 className="mb-2 text-sm font-medium text-[#102D52]">
          Price per night
        </h3>

        <input
          type="range"
          min="1000"
          max="12000"
          step="500"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#F28A32]"
        />

        <div className="mt-3 flex justify-between text-xs font-bold text-gray-500">
          <span>₹1,000</span>
          <span className="text-[#F28A32]">
            Up to ₹{maxPrice.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {/* Star rating */}
      <div className="border-b border-gray-100 pb-5">
        <h3 className="mb-4 text-sm font-medium text-[#102D52]">
          Star Category
        </h3>

        {[5, 4, 3, 2, 1].map((star) => (
          <div key={star} className="mb-3">
            <FilterCheckbox
              label={`${star} Star`}
              checked={selectedStars.includes(star)}
              onChange={() =>
                toggleSelection(star, selectedStars, setSelectedStars)
              }
            />
          </div>
        ))}
      </div>

      {/* Guest rating */}
      <div className="border-b border-gray-100 pb-5">
        <h3 className="mb-4 text-sm font-medium text-[#102D52]">
          Guest Rating
        </h3>

        {[
          { label: "Wonderful (4.5+)", value: 4.5 },
          { label: "Excellent (4.0+)", value: 4 },
          { label: "Good (3.5+)", value: 3.5 },
        ].map((rating) => (
          <div key={rating.value} className="mb-3">
            <FilterCheckbox
              label={rating.label}
              checked={minRating === rating.value}
              onChange={() =>
                setMinRating(
                  minRating === rating.value ? 0 : rating.value
                )
              }
            />
          </div>
        ))}
      </div>

      {/* Property type */}
      <div className="border-b border-gray-100 pb-5">
        <h3 className="mb-4 text-sm font-medium text-[#102D52]">
          Property Type
        </h3>

        {propertyTypes.map((type) => (
          <div key={type} className="mb-3">
            <FilterCheckbox
              label={type}
              checked={selectedTypes.includes(type)}
              onChange={() =>
                toggleSelection(type, selectedTypes, setSelectedTypes)
              }
            />
          </div>
        ))}
      </div>

      {/* Amenities */}
      <div>
        <h3 className="mb-4 text-sm font-medium text-[#102D52]">
          Facilities
        </h3>

        {facilities.map((facility) => (
          <div key={facility} className="mb-3">
            <FilterCheckbox
              label={facility}
              checked={selectedFacilities.includes(facility)}
              onChange={() =>
                toggleSelection(
                  facility,
                  selectedFacilities,
                  setSelectedFacilities
                )
              }
            />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F9FC]">

      {/* HOTEL SEARCH, directly below the navigation header */}
      <section className="bg-[#102D52] px-4 py-2  text-white sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 gap-2 rounded-2xl border border-orange-500 bg-white p-2 shadow-xl md:grid-cols-2 
          lg:grid-cols-[1fr_1.2fr_1.3fr_1.2fr_72px]">
            <div className="flex min-h-[68px] min-w-0 items-center gap-3 rounded-xl border border-gray-200 px-3 py-3">
              <MapPin size={23} className="shrink-0 text-[#102D52]" />
              <div className="min-w-0 flex-1">
                <label className="mb-1 block text-xs font-semibold text-gray-500">Select Country</label>
                <select value={country} onChange={(event) => setCountry(event.target.value)} className="w-full cursor-pointer bg-transparent text-sm font-bold text-[#102D52] outline-none">
                  <option>India</option><option>United Arab Emirates</option><option>Thailand</option><option>Singapore</option><option>Malaysia</option><option>Maldives</option><option>Indonesia</option><option>France</option><option>United Kingdom</option><option>United States</option><option>Other</option>
                </select>
              </div>
            </div>

            <div className="flex min-h-[68px] min-w-0 items-center gap-3 rounded-xl border border-gray-200 px-3 py-3">
              <Hotel size={23} className="shrink-0 text-[#102D52]" />
              <div className="min-w-0 flex-1">
                <label className="mb-1 block text-xs font-semibold text-gray-500">Destination</label>
                <input value={destination} onChange={(event) => setDestination(event.target.value)} placeholder="Where are you going?" className="w-full bg-transparent text-sm font-bold text-[#102D52] outline-none placeholder:font-medium placeholder:text-gray-400" />
              </div>
            </div>

            <div className="flex min-h-[68px] min-w-0 items-center gap-3 rounded-xl border border-gray-200 px-3 py-3">
              <CalendarDays size={23} className="shrink-0 text-[#102D52]" />
              <div className="min-w-0 flex-1">
                <label className="mb-1 block text-xs font-semibold text-gray-500">Check-in / Check-out</label>
                <div className="grid grid-cols-2 gap-2">
                  <input aria-label="Check-in" type="date" value={checkIn} onChange={(event) => { setCheckIn(event.target.value); if (checkOut && event.target.value >= checkOut) setCheckOut(""); }} className="w-full min-w-0 bg-transparent text-xs text-[#102D52] outline-none sm:text-sm" />
                  <input aria-label="Check-out" type="date" min={checkIn || undefined} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} className="w-full min-w-0 bg-transparent text-xs text-[#102D52] outline-none sm:text-sm" />
                </div>
              </div>
            </div>

            <div className="relative flex min-h-[68px] min-w-0 items-center gap-3 rounded-xl border border-gray-200 px-3 py-3">
              <Users size={23} className="shrink-0 text-[#102D52]" />
              <button type="button" onClick={() => setOccupancyOpen(!occupancyOpen)} className="flex min-w-0 flex-1 items-center justify-between gap-2 text-left">
                <span className="min-w-0"><span className="block text-xs font-semibold text-gray-500">Guests &amp; Rooms</span><span className="mt-1 block truncate text-sm text-[#102D52]">{adults} Adults . {children} Children .  {rooms} Rooms</span></span>
                <ChevronDown size={17} />                                                                                                                                                                                  
              </button>
              {occupancyOpen && <div className="absolute right-0 top-[calc(100%+10px)] z-50 w-[290px] rounded-2xl border border-gray-200 bg-white p-4 text-[#102D52] shadow-2xl">
                {[{ label: "Adults", value: adults, change: setAdults, minimum: 1 }, { label: "Children", value: children, change: setChildren, minimum: 0 }, { label: "Rooms", value: rooms, change: setRooms, minimum: 1 }].map((item) => <div key={item.label} className="flex items-center justify-between border-b border-gray-100 py-3 last:border-0"><span className="text-sm font-bold">{item.label}</span><span className="flex items-center gap-3"><button type="button" disabled={item.value <= item.minimum} onClick={() => item.change((value) => Math.max(item.minimum, value - 1))} className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 disabled:opacity-30"><Minus size={14} /></button><span className="w-4 text-center text-sm">{item.value}</span><button type="button" onClick={() => item.change((value) => value + 1)} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#102D52] text-white"><Plus size={14} /></button></span></div>)}
                <button type="button" onClick={() => setOccupancyOpen(false)} className="mt-3 w-full rounded-lg bg-[#102D52] py-2.5 text-sm font-bold text-white hover:bg-[#F28A32]">Done</button>
              </div>}
            </div>

            <button type="button" onClick={() => { setSearch(destination.trim()); setOccupancyOpen(false); }}
             aria-label="Search hotels" className="flex min-h-[68px] items-center cursor-pointer justify-center rounded-xl bg-[#F28A32]
              px-3 text-white shadow-sm transition-colors hover:bg-[#df7520]" title="Search hotels">
                <Search size={20} strokeWidth={2.5} /></button>
          </div>
        </div>
      </section>


      {/* CATEGORY NAVIGATION */}
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-[1200px] gap-3 overflow-x-auto px-4 py-2 sm:px-6">
          {categories.map((category) => {
            const CategoryIcon = category.icon;

            return (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition ${
                  activeCategory === category.name
                    ? "border-gray-400 bg-orange-500 text-white"
                    : "border-gray-200 bg-white text-gray-600 hover:border-orange-300 hover:text-[#F28A32]"
                }`}
              >
                <CategoryIcon size={16} />
                {category.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-[1200px] px-4 py-1 sm:px-6 sm:py-1">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xs font-semibold text-[#102D52] sm:text-sm">
              {activeCategory}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredHotels.length} properties found
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(true)}
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-[#102D52] lg:hidden"
            >
              <SlidersHorizontal size={17} />
              Filters
            </button>

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3">
              <ArrowUpDown size={16} className="text-[#F28A32]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="max-w-[155px] bg-transparent py-3 text-xs font-bold text-[#102D52] outline-none sm:text-sm"
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">

          {/* DESKTOP LEFT FILTER SIDEBAR */}
          <aside className="hidden lg:block">
            <div className="sticky top-5">
              <FilterSidebar />
            </div>
          </aside>

          {/* HOTEL LISTINGS */}
          <section className="space-y-5">

            {filteredHotels.length > 0 ? (
              filteredHotels.map((hotel) => (
                <article
                  key={hotel.id}
                  className="group grid overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:grid-cols-[260px_minmax(0,1fr)]"
                >

                  {/* HOTEL IMAGE */}
                  <div className="relative h-[220px] overflow-hidden sm:h-full sm:min-h-[245px]">
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute left-3 top-3 rounded-full bg-white px-3 py-1.5 text-[10px] font-extrabold 
                    text-[#102D52] shadow">
                      {hotel.category}
                    </div>

                    <button
                      onClick={() => toggleFavorite(hotel.id)}
                      aria-label="Add to favourites"
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow
                       transition hover:scale-110"
                    >
                      <Heart
                        size={18}
                        fill={
                          favorites.includes(hotel.id)
                            ? "#F28A32"
                            : "none"
                        }
                        className={
                          favorites.includes(hotel.id)
                            ? "text-[#F28A32]"
                            : "text-gray-500"
                        }
                      />
                    </button>
                  </div>

                  {/* HOTEL INFORMATION */}
                  <div className="flex min-w-0 flex-col justify-between p-4 sm:p-5">

                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="mb-2 flex items-center gap-1">
                            {Array.from({ length: hotel.stars }).map(
                              (_, index) => (
                                <Star
                                  key={index}
                                  size={13}
                                  fill="#F28A32"
                                  className="text-[#F28A32]"
                                />
                              )
                            )}
                          </div>

                          <h3 className="text-lg font-bold text-blue-900 
                          transition group-hover:text-[#F28A32] sm:text-xl">
                            {hotel.name}
                          </h3>

                          <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                            <MapPin size={14} className="text-[#F28A32]" />
                            {hotel.location} {" "} {" "}   <a
  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${hotel.name}, ${hotel.location}`
  )}`}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-blue-600 transition hover:text-[#102D52]"
>
  {/* <MapPin size={12} /> */}
  view map
  <ArrowRight size={12} />
</a>
                          </p>
                          
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="text-right">
                            <p className="text-xs font-bold text-[#102D52]">
                              {hotel.ratingText}
                            </p>
                            <p className="text-[10px] text-gray-400">
                              {hotel.reviews.toLocaleString("en-IN")} reviews
                            </p>
                          </div>

                          <div className="rounded-lg bg-[#102D52] px-2 py-1 text-sm font-medium text-white">
                            {hotel.rating}
                          </div>
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-6 text-gray-500">
                        {hotel.description}
                      </p>

                      {/* AMENITIES */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {hotel.amenities.slice(0, 4).map((amenity) => (
                          <span
                            key={amenity}
                            className="flex items-center gap-1 rounded-lg bg-gray-50 px-2.5 py-2 text-[10px] font-semibold text-gray-600"
                          >
                            {amenity === "Free Wi-Fi" ? (
                              <Wifi size={13} />
                            ) : amenity === "Swimming Pool" ? (
                              <Waves size={13} />
                            ) : amenity === "Restaurant" ? (
                              <Utensils size={13} />
                            ) : amenity === "Parking" ? (
                              <CarFront size={13} />
                            ) : (
                              <Dumbbell size={13} />
                            )}
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* PRICE AND DETAILS BUTTON */}
                    <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-dashed border-gray-200 pt-4">

                      <div>
                        <p className="text-[10px] font-semibold text-gray-400">
                          Starting price / night
                        </p>

                        <div className="mt-1 flex items-center gap-2">
                          <span className="text-lg font-bold text-[#102D52]">
                            ₹{hotel.price.toLocaleString("en-IN")}
                          </span>

                          <span className="text-xs text-gray-400 line-through">
                            ₹{hotel.mrp.toLocaleString("en-IN")}
                          </span>
                        </div>

                        <p className="mt-1 text-[10px] text-green-600">
                          <CheckCircle2 size={12} className="mr-1 inline" />
                          Taxes may apply
                        </p>
                      </div>

                     <button
  onClick={() =>
    navigate("/hotel-details", {
      state: { hotel },
    })
  }
 className="bg-orange-500 p-2 rounded-xl text-white text-[11px] font-medium cursor-pointer
  active:scale-90 duration-200">
  View Details
</button>

                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="rounded-2xl border border-gray-100 bg-white px-5 py-16 text-center">
                <Hotel size={45} className="mx-auto text-gray-300" />

                <h3 className="mt-4 text-xl font-black text-[#102D52]">
                  No Hotels Found
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Try changing your category or filters.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-5 rounded-xl bg-[#F28A32] px-6 py-3 text-sm font-bold text-white"
                >
                  Clear All Filters
                </button>
              </div>
            )}

          </section>
        </div>
      </main>

      {/* MOBILE FILTER DRAWER */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close filters"
            onClick={() => setShowFilters(false)}
            className="absolute inset-0 bg-black/50"
          />

          <div className="absolute bottom-0 left-0 top-0 w-[88%] max-w-[360px] overflow-y-auto bg-[#F7F9FC] p-4 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-black text-[#102D52]">
                Filter Hotels
              </h2>

              <button
                onClick={() => setShowFilters(false)}
                className="rounded-full bg-white p-2 text-[#102D52]"
              >
                <X size={20} />
              </button>
            </div>

            <FilterSidebar />

            <button
              onClick={() => setShowFilters(false)}
              className="mt-4 w-full rounded-xl bg-[#F28A32] py-4 font-extrabold text-white"
            >
              Show {filteredHotels.length} Hotels
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default HotelListing;




