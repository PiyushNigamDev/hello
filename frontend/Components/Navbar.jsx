import { useState } from "react";
import { useLocation } from "react-router-dom";
import vnexIndiaLogo from "../src/assets/VNEX_INDIA_LOGO1.png";
import LoginForm from "./LoginForm";
import { FaTimes } from 'react-icons/fa'; 
import { HiX } from 'react-icons/hi';
const serviceLinks = [
  ["VNEX Mart", "/VNEXMart"],
  ["VNEX Herbal", "/VNEXHerbal"],
  ["VNEX Holidays", "/VNEXHoliday"],
  ["Bandhan Real Estate", "/VNEXBandhan"],
  ["BEEMA BAZAAR", "/BEMABAZAAR"],
  ["More from VNEX", "/moreaboutVNEX"],
];

const signInClass = "rounded-full border-2 border-blue-700 cursor-pointer bg-white px-5 py-1.5 text-sm font-semibold text-blue-700 transition-all duration-300 hover:bg-blue-700 hover:text-white hover:shadow-lg hover:shadow-blue-700/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 active:scale-95 motion-reduce:transition-none";
const signUpClass = "rounded-full cursor-pointer bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-1.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/50 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300 active:translate-y-0 active:scale-95 motion-reduce:transition-none";
const navLinkClass = "relative rounded-lg px-2 py-2 text-sm font-semibold text-slate-700 transition hover:text-orange-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200 after:absolute after:bottom-1 after:left-2 after:right-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-orange-500 after:transition-transform hover:after:scale-x-100 focus-visible:after:scale-x-100";

function Logo() {
  return (
    <a href="/" aria-label="VNEX India Group of Companies home" className="flex shrink-0 items-center rounded-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300">
      <img src={vnexIndiaLogo} alt="VNEX India Group of Companies" className="h-14 w-auto max-w-[min(68vw,24rem)] object-contain [clip-path:inset(0_0_2px_2px)] sm:h-16" />
    </a>
  );
}

export default function Navbar({ onSignIn, onSignUp }) {
  const [open, setOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const normalizedPath = pathname.toLowerCase();
  const isServicesActive = (normalizedPath === "/" && hash === "#services") || serviceLinks.some(([, href]) => href.toLowerCase() === normalizedPath);
  const navClass = (active) => navLinkClass + (active ? " after:scale-x-100 text-orange-600" : "");

  const handleSignIn = () => {
    setOpen(false);
    if (onSignIn) onSignIn();
    else setIsLoginOpen(true);
  };
  const handleSignUp = () => {
    setOpen(false);
    onSignUp?.();
  };
  const closeMenus = () => {
    setOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <>
    <header id="top" className="sticky top-0 z-50 border-b border-blue-100 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <Logo />

        <div className="hidden items-center gap-1 lg:flex">
          <a href="/" className={navClass(normalizedPath === "/")}>Home</a>
          <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
            <button type="button" onClick={() => setServicesOpen((value) => !value)} aria-expanded={servicesOpen} aria-haspopup="true" className={`${navClass(isServicesActive)} inline-flex items-center gap-1`}>
              Our Services
              <svg viewBox="0 0 20 20" className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.09 1.032l-4.25 4.5a.75.75 0 0 1-1.09 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" clipRule="evenodd" /></svg>
            </button>
            {servicesOpen && (
              <div className="absolute left-0 top-full z-50 mt-2 w-60 rounded-2xl
               border border-blue-100 bg-white p-2 shadow-xl shadow-blue-950/10">
                <a href="#services" onClick={closeMenus} 
                className="mb-1 block rounded-xl px-3 py-2.5 text-xs font-extrabold 
                uppercase tracking-wider text-orange-600
                 hover:bg-orange-50">View all services</a>
                {serviceLinks.map(([label, href]) =>
                   <a key={href} href={href} onClick={closeMenus}
                    className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-800">{label}</a>)}
              </div>
            )}
          </div>
          <a href="/event" className={navClass(normalizedPath === "/event")}>Events</a>
          <a href="/shop" className={navClass(normalizedPath === "/shop")}>Shop</a>
          <a href="/contactus" className={navClass(normalizedPath === "/contactus")}>Contact Us</a>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <button type="button" onClick={handleSignIn} className={signInClass}>Sign in</button>
          <button type="button" onClick={handleSignUp} className={signUpClass}>Sign up</button>
        </div>

        <button type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" className="flex h-9 w-9 shrink-0 flex-col items-center justify-center gap-1 rounded-xl border-2 border-blue-700 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 active:scale-95 lg:hidden">
          <span className={`h-0.5 w-6 rounded-full bg-blue-700 transition-all duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 rounded-full bg-orange-500 transition-all duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 rounded-full bg-blue-700 transition-all duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

    </header>
    <div aria-hidden={!open} className={`fixed inset-0 z-[60] transition-opacity duration-300 lg:hidden ${open ? "visible bg-slate-950/30 opacity-100" : "invisible pointer-events-none opacity-0"}`} onClick={closeMenus}>
      <div id="mobile-menu" className={`absolute left-0 top-0 max-h-dvh w-full overflow-y-auto border-b border-blue-100 bg-white px-4 py-4 shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`} onClick={(event) => event.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between border-b border-blue-100 pb-3">
          <Logo />
          <button type="button" onClick={closeMenus} aria-label="Close menu" className="rounded-lg px-3 py-2 text-sm font-semibold text-blue-700
           hover:bg-blue-50">
                  <FaTimes size={24} color="gray" />

           </button>
        </div>
        <div className="flex flex-col gap-1 sm:px-2">
          <a href="/" onClick={closeMenus} className={navClass(normalizedPath === "/")}>Home</a>
          <button type="button" onClick={() => setMobileServicesOpen((value) => !value)} aria-expanded={mobileServicesOpen} className={`${navClass(isServicesActive)} flex w-full items-center justify-between text-left`}>
            Our Services <svg viewBox="0 0 20 20" className={`h-4 w-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.09 1.032l-4.25 4.5a.75.75 0 0 1-1.09 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" clipRule="evenodd" /></svg>
          </button>
          {mobileServicesOpen && (
            <div className="ml-3 flex flex-col border-l-2 border-orange-100 pl-3">
              <a href="#services" onClick={closeMenus} className="rounded-lg px-3 py-2 text-xs font-extrabold uppercase tracking-wider text-orange-600">View all services</a>
              {serviceLinks.map(([label, href]) => <a key={href} href={href} onClick={closeMenus} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-800">{label}</a>)}
            </div>
          )}
          <a href="/event" onClick={closeMenus} className={navClass(normalizedPath === "/event")}>Events</a>
          <a href="/shop" onClick={closeMenus} className={navClass(normalizedPath === "/shop")}>Shop</a>
          <a href="/contactus" onClick={closeMenus} className={navClass(normalizedPath === "/contactus")}>Contact Us</a>
          <div className="mt-3 flex gap-3 border-t border-blue-100 pt-4">
            <button type="button" onClick={handleSignIn} className={`${signInClass} flex-1`}>Sign in</button>
            <button type="button" onClick={handleSignUp} className={`${signUpClass} flex-1`}>Sign up</button>
          </div>
        </div>
      </div>
    </div>
    {isLoginOpen && <LoginForm onClose={() => setIsLoginOpen(false)} onCreateAccount={() => { setIsLoginOpen(false); handleSignUp(); }} />}
    </>
  );
}












