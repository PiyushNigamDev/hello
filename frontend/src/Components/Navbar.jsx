
import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Plane,
  BedDouble,
  PlaneTakeoff,
  CarFront,
  Compass,
  BusFront,
  Menu,
  X,
  House,
  TrainFront ,
  ChevronDown,
  LayoutGrid,
  Search,
  UserRound,
  LogOut,
} from "lucide-react";

const countries = [
  { name: "India", code: "in", short: "IN", currency: "INR — Indian Rupee" },
  { name: "United States", code: "us", short: "US", currency: "USD — US Dollar" },
  { name: "United Kingdom", code: "gb", short: "UK", currency: "GBP — Pound Sterling" },
  { name: "United Arab Emirates", code: "ae", short: "UAE", currency: "AED — UAE Dirham" },
  { name: "Singapore", code: "sg", short: "SG", currency: "SGD — Singapore Dollar" },
  { name: "Australia", code: "au", short: "AU", currency: "AUD — Australian Dollar" },
  { name: "Canada", code: "ca", short: "CA", currency: "CAD — Canadian Dollar" },
];

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [countryModalOpen, setCountryModalOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [countryQuery, setCountryQuery] = useState("");
  const [packagesOpen, setPackagesOpen] = useState(false);
  const [mobilePackagesOpen, setMobilePackagesOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("user") || "null"); }
    catch { return null; }
  });
  const navigate = useNavigate();
  const packagesRef = useRef(null);
  const desktopProfileRef = useRef(null);
  const mobileProfileRef = useRef(null);
  const { pathname, search } = useLocation();
  const currentMode = new URLSearchParams(search).get("mode");
  const mode = currentMode || "stay";
  const modePaths = {
    stay: "/hotels",
    flight: "/flights",
    villa: "/villa",
    "flight-hotel": "/flight-hotel",
    activities: "/activities",
    transfers: "/airport-transfers",
    train: "/trains",
  };
  const activePath = pathname === "/" ? (currentMode ? modePaths[mode] : "/") : pathname;

  const packageLinks = [
    { name: "Holiday Packages", path: "/packages" },
    { name: "Honeymoon", path: "/packages/honeymoon" },
    { name: "Corporate", path: "/packages/corporate" },
    { name: "Group", path: "/packages/group" },
    { name: "Solo", path: "/packages/solo" },
  ];
  const countrySuggestions = countries.filter((country) =>
    `${country.name} ${country.short} ${country.currency}`
      .toLowerCase()
      .includes(countryQuery.trim().toLowerCase())
  );

  useEffect(() => {
    const closePackagesOnOutsideClick = (event) => {
      if (!packagesRef.current?.contains(event.target)) setPackagesOpen(false);
    };
    document.addEventListener("click", closePackagesOnOutsideClick);
    return () => document.removeEventListener("click", closePackagesOnOutsideClick);
  }, []);

  useEffect(() => {
    const syncUser = () => {
      try { setUser(JSON.parse(localStorage.getItem("user") || "null")); }
      catch { setUser(null); }
    };
    window.addEventListener("storage", syncUser);
    window.addEventListener("user-auth-changed", syncUser);
    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("user-auth-changed", syncUser);
    };
  }, []);

  useEffect(() => {
    const closeProfileOnOutsideClick = (event) => {
      const insideDesktopMenu = desktopProfileRef.current?.contains(event.target);
      const insideMobileMenu = mobileProfileRef.current?.contains(event.target);
      if (!insideDesktopMenu && !insideMobileMenu) setProfileOpen(false);
    };
    document.addEventListener("click", closeProfileOnOutsideClick);
    return () => document.removeEventListener("click", closeProfileOnOutsideClick);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setProfileOpen(false);
    setMobileMenu(false);
    window.dispatchEvent(new Event("user-auth-changed"));
    navigate("/");
  };

  const profileMenu = (mobile = false) => (
    <div ref={mobile ? mobileProfileRef : desktopProfileRef} className={`relative ${mobile ? "w-full" : ""}`}>
      <button type="button" onClick={() => setProfileOpen((open) => !open)} aria-expanded={profileOpen} aria-label="User profile menu" className={`flex items-center gap-2 rounded-lg px-3 py-2 transition hover:bg-white/10 ${mobile ? "w-full" : ""}`}>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F28A32] font-bold text-white">{(user?.fullName || user?.name || "U").trim().charAt(0).toUpperCase()}</span>
        <span className="max-w-28 truncate text-sm font-semibold">{user?.fullName || user?.name || "My Account"}</span>
        <ChevronDown size={15} className={profileOpen ? "rotate-180" : ""} />
      </button>
      {profileOpen && <div className={`absolute z-50 mt-2 w-48 overflow-hidden rounded-xl border border-gray-100 bg-white py-2 text-[#102D52] shadow-xl ${mobile ? "left-0" : "right-0"}`}>
        <Link to="/myaccount" onClick={() => { setProfileOpen(false); setMobileMenu(false); }} className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-orange-50"><UserRound size={16} /> My Profile</Link>
        <button type="button" onClick={logout} className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50"><LogOut size={16} /> Logout</button>
      </div>}
    </div>
  );

  const travelLinks = [
    { name: "All", icon: LayoutGrid, path: "/" },
    { name: "Hotel", icon: BedDouble, path: "/hotels" },
    { name: "Flights", icon: Plane, path: "/flights" },
    {name:"Villa", icon:House , path:"/villa"},
    { name: "Flight + Hotel", icon: PlaneTakeoff, path: "/flight-hotel" },
    // { name: "Car Rental", icon: CarFront, path: "/cabs" },
    { name: "Activities", icon: Compass, path: "/activities" },
    { name: "Airport Transfers", icon: BusFront, path: "/airport-transfers" },
    { name: "Trains", icon: TrainFront, path: "/trains" },

     
  ];

  return (
    <header className="relative z-50 w-full bg-[#102D52] text-white shadow-lg">

      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">

        {/* TOP NAVBAR */}
        <div className="flex min-h-[68px] items-center justify-between gap-4">

          {/* LOGO */}
          <Link to="/" className="flex shrink-0 items-center gap-2">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F28A32]">
              <Plane size={23} className="-rotate-12 text-white" />
            </div>

            <div>
              <h1 className="text-xl font-black tracking-tight sm:text-2xl">
                VNEX<span className="text-[#F28A32]">HOLIDAYS</span>
              </h1>

              <p className="text-[8px] font-semibold uppercase tracking-[0.28em] text-blue-100 sm:text-[9px]">
                Discover The World
              </p>
            </div>

          </Link>

          {/* DESKTOP TOP ACTIONS */}
          <div className="hidden items-center gap-5 lg:flex">

            <div ref={packagesRef} className="relative">
              <button
                type="button"
                onClick={() => setPackagesOpen((open) => !open)}
                aria-expanded={packagesOpen}
                className="flex items-center gap-1 whitespace-nowrap text-sm transition hover:text-orange-300"
              >
                Packages <ChevronDown size={15} />
              </button>
              {packagesOpen && (
                <div className="absolute left-0 top-full z-50 mt-3 w-52 overflow-hidden rounded-xl border border-gray-100 bg-white py-2 text-[#102D52] shadow-xl">
                  {packageLinks.map((item) => (
                    <Link key={item.name} to={item.path} onClick={() => setPackagesOpen(false)} className="block px-4 py-2.5 text-sm transition hover:bg-orange-50 hover:text-[#F28A32]">
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => { setCountryQuery(""); setCountryModalOpen(true); }}
              className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-semibold transition hover:bg-white/10"
              aria-label={`Select country. Current country: ${selectedCountry.name}`}
            >
              <img src={`https://flagcdn.com/w40/${selectedCountry.code}.png`} alt="" className="h-5 w-7 rounded-sm object-cover" />
              <span>{selectedCountry.short}</span>
              <ChevronDown size={15} />
            </button>

            {user ? profileMenu() : <><Link
              to="/sign-up"
              className="rounded-md border border-white bg-white px-5 py-2.5 text-sm font-bold text-[#102D52] transition hover:bg-orange-400 hover:text-white hover:border-orange-400"
            >
              Register
            </Link>

            <Link
              to="/login"
              className="rounded-md border border-white bg-white px-5 py-2.5 text-sm font-bold text-[#102D52] transition hover:bg-orange-400 hover:text-white hover:border-orange-400"
            >
              Sign in
            </Link></>}

          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X size={23} /> : <Menu size={23} />}
          </button>

        </div>

        {/* SECOND NAVIGATION ROW */}
        <nav className="hidden min-h-[70px] items-center gap-2 overflow-x-auto pb-3 lg:flex">

          {travelLinks.map((item) => {
            const Icon = item.icon;
            const isActive = activePath === item.path;

            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-sm font-medium transition duration-300 ${
                  isActive
                    ? "border-b-[#F28A32] text-orange-300"
                    : "border-b-transparent hover:border-b-[#F28A32] hover:text-orange-300"
                }`}
              >
                <Icon size={21} strokeWidth={1.8} />
                {item.name}
              </Link>
            );
          })}

        </nav>

        {/* MOBILE NAVIGATION */}
        {mobileMenu && (
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenu(false)}
            className="fixed inset-0 z-[60] bg-black/45 lg:hidden"
          />
        )}
        <div
          aria-hidden={!mobileMenu}
          className={`fixed inset-y-0 right-0 z-[70] w-[min(88vw,380px)] overflow-y-auto border-l border-white/15 bg-[#102D52] px-4 pb-6 pt-5 shadow-2xl transition-transform duration-500 ease-in-out lg:hidden ${
            mobileMenu ? "translate-x-0" : "pointer-events-none translate-x-full"
          }`}
        >
          <div className="mb-4 flex items-center justify-between border-b border-white/15 pb-4">
            <span className="text-sm font-bold">Navigation</span>
            <button type="button" onClick={() => setMobileMenu(false)} aria-label="Close navigation menu" className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 hover:bg-white/10">
              <X size={20} />
            </button>
          </div>

            <div className="mb-4 grid grid-cols-2 gap-2">

              {travelLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setMobileMenu(false)}
                    className="flex items-center gap-2 rounded-lg border border-white/15 px-3 py-3 text-sm
                     transition hover:bg-white/10"
                  >
                    <Icon size={19} className="text-orange-300" />
                    {item.name}
                  </Link>
                );
              })}

            </div>

            <div className="flex flex-wrap gap-2 border-t border-white/15 pt-4">

              <div className="w-full">
                <button
                  type="button"
                  onClick={() => setMobilePackagesOpen((open) => !open)}
                  aria-expanded={mobilePackagesOpen}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold"
                >
                  Packages <ChevronDown size={16} className={mobilePackagesOpen ? "rotate-180" : ""} />
                </button>
                {mobilePackagesOpen && (
                  <div className="ml-3 border-l border-white/20 pl-3">
                    {packageLinks.map((item) => (
                      <Link key={item.name} to={item.path} onClick={() => { setMobileMenu(false); setMobilePackagesOpen(false); }} className="block rounded-lg px-3 py-2 text-sm text-blue-100 transition hover:bg-white/10 hover:text-white">
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => { setCountryQuery(""); setCountryModalOpen(true); }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition hover:bg-white/10"
                aria-label={`Select country. Current country: ${selectedCountry.name}`}
              >
                <img src={`https://flagcdn.com/w40/${selectedCountry.code}.png`} alt="" className="h-5 w-7 rounded-sm object-cover" />
                <span>{selectedCountry.short}</span>
                <ChevronDown size={15} />
              </button>

              {user ? profileMenu(true) : (
                <><Link
                to="/register"
                onClick={() => setMobileMenu(false)}
                className="rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-[#102D52]"
              >
                Register
              </Link>

              <Link
                to="/login"
                onClick={() => setMobileMenu(false)}
                className="rounded-lg border border-white px-5 py-2.5 text-sm font-bold"
              >
                Sign in
              </Link></>
              )}

            </div>

        </div>

      </div>

      {countryModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4" onClick={() => setCountryModalOpen(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="country-picker-title" onClick={(event) => event.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-5 text-[#102D52] shadow-2xl sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 id="country-picker-title" className="text-lg font-bold">Choose your country</h2>
              <button type="button" onClick={() => setCountryModalOpen(false)} className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#102D52]" aria-label="Close country picker"><X size={20} /></button>
            </div>
            <label className="mb-3 flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 focus-within:border-[#F28A32]">
              <Search size={18} className="shrink-0 text-gray-400" />
              <input
                type="search"
                value={countryQuery}
                onChange={(event) => setCountryQuery(event.target.value)}
                placeholder="Search country or currency"
                className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
                autoFocus
              />
            </label>
            <div className="max-h-[60vh] space-y-1 overflow-y-auto">
              {countrySuggestions.length ? countrySuggestions.map((country) => (
                <button key={country.code} type="button" onClick={() => { setSelectedCountry(country); setCountryModalOpen(false); }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition hover:bg-slate-100 ${selectedCountry.code === country.code ? "bg-orange-50 font-semibold" : ""}`}>
                  <img src={`https://flagcdn.com/w40/${country.code}.png`} alt="" className="h-5 w-7 rounded-sm object-cover" />
                  <span className="flex flex-1 flex-col">
                    <span>{country.name}</span>
                    <span className="text-xs font-normal text-gray-500">{country.currency}</span>
                  </span>
                </button>
              )) : <p className="px-3 py-5 text-center text-sm text-gray-500">No matching countries found.</p>}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;


