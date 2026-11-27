// pages/ContactUs.jsx — VNEX INDIA
// Theme: blue, orange, white
// Needs: React + Tailwind CSS (and the cart-shake animation you added before)

import { useState } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import RegisterForm from "../Components/RegisterForm";

const CONTACT = {
  phone: "+91 XXXXX XXXXX",
  phoneLink: "tel:+91XXXXXXXXXX",
  whatsappLink: "https://wa.me/91XXXXXXXXXX",
  email: "info@yourdomain.com",
  address: "Your full office address, City, State, PIN code",
  hours: "Monday to Saturday, 10:00 AM to 7:00 PM",
 mapSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3561.6729030478527!2d80.99119297521978!3d26.786694676722476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399be4a94447770d%3A0xac7a97620a480fe3!2sCRESCENT%20MALL%20%26%20HEIGHTS!5e0!3m2!1sen!2sin!4v1793174612117!5m2!1sen!2sin",
};

const services = [
  "VNEX Mart",
  "VNEX Herbal",
  "VNEX Holiday Package",
  "VNEX Bandhan",
  "BEEMA BAZAAR",
  "Other",
];

const quickCards = [
  {
    icon: "📞",
    title: "Call us",
    value: CONTACT.phone,
    hint: "Tap to call",
    href: CONTACT.phoneLink,
  },
  {
    icon: "💬",
    title: "WhatsApp",
    value: "Chat with us",
    hint: "Tap to chat",
    href: CONTACT.whatsappLink,
  },
  {
    icon: "✉️",
    title: "Email us",
    value: CONTACT.email,
    hint: "Tap to write",
    href: `mailto:${CONTACT.email}`,
  },
  {
    icon: "📍",
    title: "Visit us",
    value: CONTACT.address,
    hint: CONTACT.hours,
  },
];

const inputBase =
  "w-full rounded-xl border-2 bg-blue-50/40 px-4 py-3 text-base text-blue-950 placeholder:text-slate-400 transition focus:bg-white focus:outline-none focus:ring-4";
const inputOk = "border-blue-100 focus:border-orange-400 focus:ring-orange-100";
const inputBad = "border-red-400 focus:border-red-400 focus:ring-red-100";

function Field({ label, id, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-blue-900">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactUs() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [service, setService] = useState("VNEX Mart");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const onChange = (e) => {
    const { name, value } = e.target;
    const clean = name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setForm((f) => ({ ...f, [name]: clean }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: "" }));
  };

  const validate = () => {
    const er = {};
    if (form.name.trim().length < 2) er.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(form.phone)) er.phone = "Please enter a correct 10 digit mobile number.";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Please enter a correct email.";
    if (form.message.trim().length < 10) er.message = "Please write at least 10 letters.";
    return er;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;

    setStatus("sending");
    // 🔌 Connect your backend here, for example:
    // await fetch("/api/contact", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ ...form, service }),
    // });
    await new Promise((r) => setTimeout(r, 800));
    setStatus("sent");
    setForm({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <>
      <Navbar onSignUp={() => setIsRegisterOpen(true)} />

      <main className="bg-white">
        {/* ===== HERO ===== */}
   <header className="relative isolate overflow-hidden bg-gradient-to-br from-sky-500 via-slate-50 to-orange-100 px-4 pb-32 pt-16 text-center sm:px-6 sm:pb-40 sm:pt-24 lg:px-8">
  {/* blue glow: top-left corner */}
  <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-400/50 blur-3xl" />
  {/* orange glow: bottom-right corner */}
  <div className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-orange-200/20 blur-3xl" />
  <div className="pointer-events-none absolute right-10 top-10 hidden h-24 w-24 rounded-full border-4 border-white/40 sm:block" />
  <div className="pointer-events-none absolute bottom-24 left-12 hidden h-14 w-14 rounded-2xl border-4 border-orange-400/30 rotate-12 sm:block" />

  <div className="relative mx-auto max-w-3xl">
    <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600 shadow-sm ring-1 ring-orange-100">
      <span aria-hidden="true">👋</span> We are happy to help
    </span>

    <h1 className="mt-6 text-5xl font-black tracking-tight text-blue-800 sm:text-6xl lg:text-7xl">
      Contact{" "}
      <span className="relative inline-block text-orange-500">
        Us
        <span className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-300" />
      </span>
    </h1>

    <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-sm">
      Have a question about VNEX Mart, VNEX Herbal, VNEX Holiday Package, VNEX Bandhan or BEEMA
      BAZAAR? Send us a message or call us. Our team will be happy to help you.
    </p>
  </div>

  <svg
    className="absolute bottom-0 left-0 h-16 w-full sm:h-24"
    viewBox="0 0 1440 120"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      fill="#ffffff"
      d="M0,64 C240,120 480,0 720,48 C960,96 1200,120 1440,40 L1440,120 L0,120 Z"
    />
  </svg>
</header>
        {/* ===== QUICK CONTACT CARDS ===== */}
        <section className="relative z-10 -mt-24 px-4 sm:-mt-28 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {quickCards.map((c) => {
              const Tag = c.href ? "a" : "div";
              return (
                <Tag
                  key={c.title}
                  {...(c.href ? { href: c.href, target: c.href.startsWith("http") ? "_blank" : undefined, rel: "noreferrer" } : {})}
                  className="group flex flex-col rounded-3xl border border-blue-100 bg-white p-6 shadow-xl shadow-blue-900/10 transition duration-300 hover:-translate-y-1.5 hover:border-orange-300 hover:shadow-2xl hover:shadow-orange-500/20 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
                >
                  <div
                    className="flex h-14 w-14 rotate-12 items-center justify-center rounded-2xl bg-orange-500 text-2xl shadow-lg shadow-orange-500/40 group-hover:animate-cart-shake motion-reduce:group-hover:animate-none"
                    aria-hidden="true"
                  >
                    {c.icon}
                  </div>
                  <h2 className="mt-5 text-lg font-extrabold text-blue-900">{c.title}</h2>
                  <p className="mt-1 break-words text-sm font-semibold leading-6 text-slate-700">
                    {c.value}
                  </p>
                  <p className="mt-3 text-xs font-bold uppercase tracking-wide text-orange-500">
                    {c.hint}
                  </p>
                </Tag>
              );
            })}
          </div>
        </section>

        {/* ===== FORM + INFO ===== */}
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-5">
            {/* FORM */}
            <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-white to-orange-50 p-6 shadow-2xl shadow-blue-900/10 sm:p-10 lg:col-span-3">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-orange-200/50 blur-2xl" />

              <h2 className="relative text-3xl font-black tracking-tight text-blue-950 sm:text-4xl">
                Send us a <span className="text-orange-500">message</span>
              </h2>
              <p className="relative mt-2 text-base text-slate-600">
                Fill in the form and we will call you back soon.
              </p>

              {status === "sent" ? (
                <div
                  className="relative mt-8 rounded-2xl border-2 border-blue-100 bg-blue-50 p-8 text-center"
                  role="status"
                  aria-live="polite"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-3xl font-black text-white shadow-lg shadow-orange-500/40">
                    ✓
                  </div>
                  <h3 className="mt-4 text-2xl font-extrabold text-blue-900">Thank you!</h3>
                  <p className="mt-2 text-slate-600">
                    We got your message. Our team will contact you very soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 rounded-full border-2 border-blue-700 px-6 py-2.5 text-sm font-bold text-blue-700 transition hover:bg-blue-700 hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="relative mt-8 space-y-5">
                  <fieldset>
                    <legend className="mb-2 text-sm font-bold text-blue-900">
                      Which service do you need?
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {services.map((s) => (
                        <button
                          key={s}
                          type="button"
                          aria-pressed={service === s}
                          onClick={() => setService(s)}
                          className={`rounded-full border-2 px-4 py-2 text-sm font-bold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200 ${
                            service === s
                              ? "border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-500/30"
                              : "border-blue-200 bg-white text-blue-700 hover:border-orange-300 hover:text-orange-600"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Your name" id="name" error={errors.name}>
                      <input
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={onChange}
                        autoComplete="name"
                        placeholder="Enter your full name"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={`${inputBase} ${errors.name ? inputBad : inputOk}`}
                      />
                    </Field>

                    <Field label="Mobile number" id="phone" error={errors.phone}>
                      <input
                        id="phone"
                        name="phone"
                        value={form.phone}
                        onChange={onChange}
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        placeholder="10 digit mobile number"
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        className={`${inputBase} ${errors.phone ? inputBad : inputOk}`}
                      />
                    </Field>
                  </div>

                  <Field label="Email (optional)" id="email" error={errors.email}>
                    <input
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={onChange}
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={`${inputBase} ${errors.email ? inputBad : inputOk}`}
                    />
                  </Field>

                  <Field label="Your message" id="message" error={errors.message}>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={onChange}
                      rows={5}
                      placeholder="Tell us how we can help you"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className={`${inputBase} resize-none ${errors.message ? inputBad : inputOk}`}
                    />
                  </Field>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-orange-500/40 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/50 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:w-auto"
                  >
                    {status === "sending" ? "Sending..." : "Send message"}
                    {status !== "sending" && <span aria-hidden="true">→</span>}
                  </button>
                </form>
              )}
            </div>

            {/* INFO */}
            <aside className="flex flex-col gap-6 lg:col-span-2">
              <div className="relative overflow-hidden rounded-3xl bg-sky-500 p-7 text-white shadow-2xl shadow-blue-900/30 sm:p-9">
                {/* <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange-500/40 blur-2xl" /> */}
                {/* <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-sky-300/20 blur-2xl" /> */}

                <h2 className="relative text-2xl font-black sm:text-3xl">
                  Visit or <span className="text-orange-400">call us</span>
                </h2>

                <ul className="relative mt-6 space-y-5">
                  {[
                    { icon: "📍", label: "Address", value: CONTACT.address },
                    { icon: "🕒", label: "Working hours", value: CONTACT.hours },
                    { icon: "📞", label: "Phone", value: CONTACT.phone },
                    { icon: "✉️", label: "Email", value: CONTACT.email },
                  ].map((i) => (
                    <li key={i.label} className="flex gap-4">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-xl backdrop-blur"
                        aria-hidden="true"
                      >
                        {i.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-wider text-orange-300">
                          {i.label}
                        </p>
                        <p className="mt-0.5 break-words text-sm font-medium leading-6 text-blue-50 sm:text-base">
                          {i.value}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* MAP */}
              <div className="overflow-hidden rounded-3xl border-4 border-white bg-blue-50 shadow-xl shadow-blue-900/10 ring-1 ring-blue-100">
                {CONTACT.mapSrc ? (
                  <iframe
                    title="VNEX INDIA location map"
                    src={CONTACT.mapSrc}
                    className="h-64 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="flex h-64 flex-col items-center justify-center gap-2 px-6 text-center">
                    <span className="text-4xl" aria-hidden="true">🗺️</span>
                    <p className="text-sm font-semibold text-blue-900">Your map will show here</p>
                    <p className="text-xs text-slate-500">
                      Paste your Google Maps embed link in CONTACT.mapSrc
                    </p>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </section>

        {/* ===== BOTTOM CALL BAND ===== */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
  <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl border border-orange-100 bg-orange-50 p-8 text-gray-800 shadow-sm sm:flex-row sm:items-center sm:p-10">

    {/* Soft background decoration */}
    <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-orange-100/70 blur-2xl" />

    {/* Text content */}
    <div className="relative">
      <h2 className="text-2xl font-black text-blue-900 sm:text-3xl">
        Need help right now?
      </h2>

      <p className="mt-1 text-base font-medium text-gray-500">
        Call our team today and talk to us directly.
      </p>
    </div>

    {/* Call button */}
    <a
      href={CONTACT.phoneLink}
      className="relative inline-flex items-center gap-2 rounded-full bg-orange-500 px-7 py-3.5 text-base font-bold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
    >
      <span aria-hidden="true">📞</span>
      Call now
    </a>

  </div>
</section></main>

      <Footer />
      {isRegisterOpen && <RegisterForm onClose={() => setIsRegisterOpen(false)} />}
    </>
  );
}