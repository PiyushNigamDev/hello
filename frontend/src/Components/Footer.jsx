
import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  Plane,
  MapPin,
  Phone,
  Mail,
  Globe,
  ArrowRight,
  Send,
  Headphones,
  ChevronRight,
  Star,
  Clock,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";

const Footer = () => {
  const [email, setEmail] = useState("");

  const currentYear = new Date().getFullYear();

  // Newsletter form
  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email address.");
      return;
    }

    alert("Thank you for subscribing to VNEX Holidays!");

    setEmail("");
  };

  // Quick links
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Offers", path: "/offers" },
    { name: "Destinations", path: "/destinations" },
    { name: "Contact Us", path: "/contact" },
  ];

  // Travel services
  const travelServices = [
    { name: "Flights", path: "/flights" },
    { name: "Hotels", path: "/hotels" },
    { name: "Villas", path: "/villas" },
    { name: "Holiday Packages", path: "/packages" },
    { name: "Trains", path: "/trains" },
    // { name: "Cabs & Cars", path: "/cabs" },
  ];

  // Support links
  const supportLinks = [
    { name: "Help Center", path: "/help" },
    { name: "FAQs", path: "/faqs" },
    { name: "Booking Support", path: "/booking-support" },
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms & Conditions", path: "/terms" },
    { name: "Cancellation Policy", path: "/cancellation-policy" },
  ];

  // Social media links
  const socialLinks = [
    {
      name: "Instagram",
      icon: FaInstagram,
      link: "https://www.instagram.com/",
      hover: "hover:bg-[#E1306C]",
    },
    {
      name: "Facebook",
      icon: FaFacebookF,
      link: "https://www.facebook.com/",
      hover: "hover:bg-[#1877F2]",
    },
    {
      name: "YouTube",
      icon: FaYoutube,
      link: "https://www.youtube.com/",
      hover: "hover:bg-[#FF0000]",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedinIn,
      link: "https://www.linkedin.com/",
      hover: "hover:bg-[#0A66C2]",
    },
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      link: "https://www.whatsapp.com/",
      hover: "hover:bg-[#25D366]",
    },
    {
      name: "X",
      icon: FaXTwitter,
      link: "https://x.com/",
      hover: "hover:bg-black",
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#102D52] text-white">

      {/* TOP ORANGE LINE */}
      <div className="h-0.5 w-full bg-gradient-to-r from-[#F28A32] via-orange-300 to-[#F28A32]"></div>

      {/* BACKGROUND DECORATIONS */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl"></div>

      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-orange-400/10 blur-3xl"></div>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

        {/* NEWSLETTER SECTION */}
        <div className="border-b border-white/15 py-12">

          <div className="flex flex-col items-center justify-between gap-8 rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-md sm:p-8 lg:flex-row lg:p-10">

            <div className="max-w-xl text-center lg:text-left">

              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-300">

                <Star size={14} fill="currentColor" />

                Travel Inspiration

              </div>

              <h2 className="text-2xl font-black sm:text-3xl lg:text-4xl">

                Explore More.{" "}

                <span className="text-[#F28A32]">
                  Travel Better.
                </span>

              </h2>

              <p className="mt-3 text-sm leading-7 text-blue-100/80 sm:text-base">

                Subscribe to receive exciting travel offers, special
                discounts and the latest holiday updates from VNEX Holidays.

              </p>

            </div>

            {/* NEWSLETTER FORM */}
            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-lg flex-col gap-3 sm:flex-row"
            >

              <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3 transition focus-within:border-orange-400">

                <Mail size={19} className="shrink-0 text-orange-300" />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-blue-100/50"
                />

              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F28A32] px-6 py-3 font-bold text-white shadow-lg shadow-orange-500/20 transition duration-300 hover:-translate-y-1 hover:bg-orange-500"
              >

                Subscribe

                <Send size={17} />

              </button>

            </form>

          </div>

        </div>

        {/* MAIN FOOTER CONTENT */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">

          {/* COMPANY INFORMATION */}
          <div className="sm:col-span-2 lg:col-span-2">

            {/* LOGO */}
            <Link
              to="/"
              className="mb-5 inline-flex items-center gap-3"
            >

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-[#F28A32] shadow-lg shadow-orange-500/20">

                <Plane
                  size={30}
                  className="-rotate-12 text-white"
                  strokeWidth={2.5}
                />

              </div>

              <div>

                <h2 className="text-2xl font-black tracking-wide">
                  VNEX{" "}
                  <span className="text-[#F28A32]">
                    HOLIDAYS
                  </span>
                </h2>

                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-200">
                  Discover The World
                </p>

              </div>

            </Link>

            <p className="max-w-md text-sm leading-8 text-blue-100/75">

              Discover beautiful destinations, amazing holiday packages
              and unforgettable travel experiences with VNEX Holidays.
              Your journey to explore the world starts here.

            </p>

            {/* SOCIAL MEDIA ICONS */}
            <div className="mt-7">

              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
                Follow Us
              </h3>

              <div className="flex flex-wrap items-center gap-3">

                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-transparent ${social.hover}`}
                    >

                      <Icon size={19} />

                    </a>
                  );
                })}

              </div>

            </div>

          </div>

          {/* QUICK LINKS */}
          <div>

            <h3 className="mb-6 text-md font-bold">
              Quick Links
            </h3>

            <div className="mb-4 h-1 w-10 rounded-full bg-[#F28A32]"></div>

            <ul className="space-y-4">

              {quickLinks.map((item) => (
                <li key={item.name}>

                  <Link
                    to={item.path}
                    className="group flex items-center gap-2 text-sm text-blue-100/75 transition hover:translate-x-1 hover:text-[#F28A32]"
                  >

                    <ChevronRight
                      size={15}
                      className="text-[#F28A32] transition group-hover:translate-x-1"
                    />

                    {item.name}

                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* TRAVEL SERVICES */}
          <div>

            <h3 className="mb-6 text-md font-bold">
              Travel Services
            </h3>

            <div className="mb-4 h-1 w-10 rounded-full bg-[#F28A32]"></div>

            <ul className="space-y-4">

              {travelServices.map((item) => (
                <li key={item.name}>

                  <Link
                    to={item.path}
                    className="group flex items-center gap-2 text-sm text-blue-100/75 transition hover:translate-x-1 hover:text-[#F28A32]"
                  >

                    <ChevronRight
                      size={15}
                      className="text-[#F28A32] transition group-hover:translate-x-1"
                    />

                    {item.name}

                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* CUSTOMER SUPPORT */}
          <div className="sm:col-span-2 lg:col-span-1">

            <h3 className="mb-6 text-md font-bold">
              Customer Support
            </h3>

            <div className="mb-4 h-1 w-10 rounded-full bg-[#F28A32]"></div>

            <ul className="space-y-4">

              {supportLinks.map((item) => (
                <li key={item.name}>

                  <Link
                    to={item.path}
                    className="group flex items-center gap-2 text-sm text-blue-100/75 transition hover:translate-x-1 hover:text-[#F28A32]"
                  >

                    <ChevronRight
                      size={15}
                      className="text-[#F28A32] transition group-hover:translate-x-1"
                    />

                    {item.name}

                  </Link>

                </li>
              ))}

            </ul>

          </div>

        </div>

        {/* CONTACT INFORMATION */}
        <div className="grid grid-cols-1 gap-5 border-y border-white/15 py-8 sm:grid-cols-2 lg:grid-cols-4">

          {/* PHONE */}
          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-400/10 text-[#F28A32]">

              <Phone size={22} />

            </div>

            <div>

              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Call Us
              </p>

              <p className="mt-1 text-sm font-bold text-white">
                Add Your Phone Number
              </p>

            </div>

          </div>

          {/* EMAIL */}
          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-400/10 text-[#F28A32]">

              <Mail size={22} />

            </div>

            <div>

              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Email Us
              </p>

              <a
                href="mailto:info@vnexindia.com"
                className="mt-1 block text-sm font-bold text-white transition hover:text-orange-300"
              >
                info@vnexindia.com
              </a>

            </div>

          </div>

          {/* SUPPORT */}
          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-400/10 text-[#F28A32]">

              <Headphones size={22} />

            </div>

            <div>

              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Assistance
              </p>

              <p className="mt-1 text-sm font-bold text-white">
                Customer Support
              </p>

            </div>

          </div>

          {/* WEBSITE */}
          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-400/10 text-[#F28A32]">

              <Globe size={22} />

            </div>

            <div>

              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Our Website
              </p>

              <p className="mt-1 text-sm font-bold text-white">
                VNEX Holidays
              </p>

            </div>

          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="flex flex-col items-center justify-between gap-5 py-7 text-center md:flex-row md:text-left">

          <p className="text-xs leading-6 text-blue-100/60 sm:text-sm">

            © {currentYear}{" "}

            <span className="font-bold text-white">
              VNEX Holidays
            </span>

            . All Rights Reserved.

          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-blue-100/70 sm:text-sm">

            <Link
              to="/privacy-policy"
              className="transition hover:text-[#F28A32]"
            >
              Privacy Policy
            </Link>

            <span className="h-4 w-px bg-white/20"></span>

            <Link
              to="/terms"
              className="transition hover:text-[#F28A32]"
            >
              Terms & Conditions
            </Link>

            <span className="h-4 w-px bg-white/20"></span>

            <Link
              to="/contact"
              className="transition hover:text-[#F28A32]"
            >
              Contact
            </Link>

          </div>

        </div>

        {/* BOTTOM BRAND LINE */}
        <div className="pb-6 text-center">

          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-blue-200/50">

            Made for travellers, powered by Kantsoft Technologies.

          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
