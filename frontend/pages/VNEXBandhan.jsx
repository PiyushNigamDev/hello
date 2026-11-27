// import { useState } from "react";
// import Navbar from "../Components/Navbar";
// import Footer from "../Components/Footer";
// import RegisterForm from "../Components/RegisterForm";
// // import banner1 from "../src/assets/banner1.jpeg";
// const VNEXBandhan=()=>{
//           const [isRegisterOpen, setIsRegisterOpen] = useState(false);

//     return(
//           <>
//                      <Navbar onSignUp={() => setIsRegisterOpen(true)} />
//                <main>
//         {/* <div className="relative w-full overflow-hidden bg-blue-950">
//                  <img
//                 //    src={banner1}
//                    alt="VNEX Bandhan banner � "
//                    className="block aspect-[8/3] h-[300px] w-full object-cover"
//                  />
//                </div> */}
//    <div className="relative flex h-[260px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-orange-50 px-4 text-center sm:h-[320px]">
//   {/* Soft blurred colors */}
//   <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-orange-200/70 blur-3xl" />
//   <div className="pointer-events-none absolute -bottom-14 -left-10 h-56 w-56 rounded-full bg-blue-200/70 blur-3xl" />
//   <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 blur-3xl" />

//   {/* Real estate icons: shake by themselves, and shake faster on hover */}
//   {[
//     { icon: "🏠", pos: "left-3 top-3 sm:left-[5%] sm:top-[16%]", show: "flex", big: true, r: "-12deg", delay: "0s" },
//     { icon: "🔑", pos: "right-3 top-3 sm:right-[6%] sm:top-[12%]", show: "flex", big: true, r: "12deg", delay: "0.8s" },
//     { icon: "🏢", pos: "bottom-4 left-3 sm:bottom-[14%] sm:left-[12%]", show: "flex", big: true, r: "8deg", delay: "1.6s" },
//     { icon: "🏡", pos: "bottom-4 right-3 sm:bottom-[16%] sm:right-[13%]", show: "flex", big: true, r: "-10deg", delay: "2.4s" },
//     { icon: "📍", pos: "left-[22%] top-[8%]", show: "hidden sm:flex", big: false, r: "14deg", delay: "0.4s" },
//     { icon: "📄", pos: "right-[24%] top-[10%]", show: "hidden sm:flex", big: false, r: "-8deg", delay: "1.2s" },
//     { icon: "🏗️", pos: "left-[2%] top-[52%]", show: "hidden lg:flex", big: false, r: "-6deg", delay: "2s" },
//     { icon: "🤝", pos: "right-[2%] top-[52%]", show: "hidden lg:flex", big: false, r: "10deg", delay: "2.8s" },
//   ].map((i) => (
//     <span
//       key={i.icon}
//       aria-hidden="true"
//       style={{ "--r": i.r, animationDelay: i.delay, transform: `rotate(${i.r})` }}
//       className={`absolute ${i.pos} ${i.show} cursor-pointer items-center justify-center rounded-2xl bg-white/80 shadow-xl shadow-blue-900/10 backdrop-blur-sm animate-icon-wiggle hover:animate-icon-shake motion-reduce:animate-none motion-reduce:hover:animate-none ${
//         i.big ? "h-12 w-12 text-3xl sm:h-16 sm:w-16 sm:text-4xl" : "h-12 w-12 text-3xl"
//       }`}
//     >
//       {i.icon}
//     </span>
//   ))}

//   <div className="relative">
//     <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-700 shadow-md shadow-blue-900/10">
//       <span aria-hidden="true">🏠</span> Real estate
//     </span>

//     <p className="mt-4 font-black leading-none tracking-tight drop-shadow-sm">
//       <span className="text-6xl text-blue-700 sm:text-7xl lg:text-8xl">VNEX</span>{" "}
//       <span className="text-6xl text-orange-500 sm:text-7xl lg:text-8xl">BANDHAN</span>
//     </p>

//     <p className="mt-4 text-base font-semibold text-slate-600 sm:text-base  ">
// Expert guidance. Seamless search. The perfect home.    </p>
//   </div>

//   <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
// </div>
   
   
//        <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
//   <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:items-center md:gap-12">
//     {/* TITLE BOX: Welcome to VNEX (blue) + Bandhan (orange) */}
//     <div className="group relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-orange-50 via-white to-blue-50 p-8 shadow-xl shadow-blue-900/10 sm:p-12 md:order-2">
//       <div className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full bg-blue-200/60 blur-2xl" />
//       <div className="pointer-events-none absolute -bottom-12 -right-10 h-48 w-48 rounded-full bg-orange-200/60 blur-2xl" />

//       {/* Home icon: shakes on hover */}
//       <div
//         className="absolute right-5 top-5 flex h-14 w-14 rotate-12 items-center justify-center rounded-2xl bg-orange-500 text-3xl shadow-lg shadow-orange-500/40 group-hover:animate-cart-shake motion-reduce:group-hover:animate-none sm:right-8 sm:top-8 sm:h-16 sm:w-16"
//         aria-hidden="true"
//       >
//         🏠
//       </div>

//       <div className="relative">
//         <h2 className="font-black leading-[0.95] tracking-tight">
//           <span className="block text-3xl text-blue-700 sm:text-4xl">
//             Welcome to
//           </span>
//           <span className="mt-1 block text-6xl text-blue-700 sm:text-7xl lg:text-8xl">
//             VNEX
//           </span>
//           <span className="relative inline-block text-6xl text-orange-500 sm:text-7xl lg:text-8xl">
//             Bandhan
//             <span className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-300" />
//           </span>
//         </h2>

//         <p className="mt-6 max-w-sm text-base font-medium leading-7 text-slate-600 sm:text-lg">
//           Find a place you can call home.
//         </p>

//         <div className="mt-6 flex flex-wrap gap-2">
//           {["Plots", "Flats", "Houses", "Shops", "Investment"].map((item) => (
//             <span
//               key={item}
//               className="rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-bold text-blue-700 shadow-sm sm:text-sm"
//             >
//               {item}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>

//     {/* ABOUT BOX: what VNEX Bandhan is and its benefits */}
//     <div className="px-1 py-2 md:order-1 md:px-3">
//       <h3 className="text-2xl font-extrabold text-blue-950 sm:text-3xl">
//         Why choose <span className="text-orange-500">VNEX Bandhan?</span>
//       </h3>
//       <p className="mt-4 text-base leading-7 text-slate-600">
//         A home is more than walls. It is where your family grows. VNEX Bandhan
//         helps you buy the right plot, flat, house or shop with honest advice
//         and clear steps.
//       </p>

//       <div className="mt-6 grid gap-4 sm:grid-cols-2">
//         {[
//           { icon: "🏡", title: "Many choices", text: "Plots, flats, houses and shops to match your need and budget." },
//           { icon: "📍", title: "Good locations", text: "Places that are close to schools, markets and roads." },
//           { icon: "📄", title: "Clear and honest deals", text: "We explain the price and the papers in simple words." },
//           { icon: "🤝", title: "Support at every step", text: "From first visit to final deal, we stay with you." },
//         ].map((b) => (
//           <div
//             key={b.title}
//             className="flex gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
//           >
//             <div
//               className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-2xl"
//               aria-hidden="true"
//             >
//               {b.icon}
//             </div>
//             <div>
//               <h4 className="text-base font-extrabold text-blue-900">{b.title}</h4>
//               <p className="mt-0.5 text-sm leading-6 text-slate-600">{b.text}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       <a
//         href="/"
//         className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-400 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
//       >
//         Book a site visit <span aria-hidden="true">→</span>
//       </a>
//     </div>
//   </div>
// </section>
       
       
       
//                </main>
       
       
       
       
//                 <Footer />
//                      {isRegisterOpen && <RegisterForm onClose={() => setIsRegisterOpen(false)} />}
                
//                </>
//     )
// }
// export default VNEXBandhan;



import { useState } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import RegisterForm from "../Components/RegisterForm";

// Floating real estate icons in the hero
const heroIcons = [
  { icon: "🏠", pos: "left-3 top-3 sm:left-[5%] sm:top-[16%]", show: "flex", big: true, r: "-12deg", delay: "0s" },
  { icon: "🔑", pos: "right-3 top-3 sm:right-[6%] sm:top-[12%]", show: "flex", big: true, r: "12deg", delay: "0.8s" },
  { icon: "🏢", pos: "left-[11%] bottom-[34%]", show: "hidden sm:flex", big: true, r: "8deg", delay: "1.6s" },
  { icon: "🏡", pos: "right-[12%] bottom-[36%]", show: "hidden sm:flex", big: true, r: "-10deg", delay: "2.4s" },
  { icon: "📍", pos: "left-[24%] top-[9%]", show: "hidden lg:flex", big: false, r: "14deg", delay: "0.4s" },
  { icon: "📄", pos: "right-[25%] top-[10%]", show: "hidden lg:flex", big: false, r: "-8deg", delay: "1.2s" },
];

// Cards that float over the bottom of the hero
const propertyCards = [
  { icon: "🌳", title: "Plots", text: "Land in good locations for your future.", hint: "Know more" },
  { icon: "🏢", title: "Flats", text: "Comfortable flats for every budget.", hint: "Know more" },
  { icon: "🏡", title: "Houses", text: "Homes where your family can grow.", hint: "Know more" },
  { icon: "🏪", title: "Shops", text: "Good spots to start or grow your business.", hint: "Know more" },
];

const benefits = [
  { icon: "🏡", title: "Many choices", text: "Plots, flats, houses and shops to match your need and budget." },
  { icon: "📍", title: "Good locations", text: "Places that are close to schools, markets and roads." },
  { icon: "📄", title: "Clear and honest deals", text: "We explain the price and the papers in simple words." },
  { icon: "🤝", title: "Support at every step", text: "From first visit to final deal, we stay with you." },
];

export default function VNEXBandhan() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  return (
    <>
      <Navbar onSignUp={() => setIsRegisterOpen(true)} />

      <main className="bg-white">
        {/* ===== HERO (same design as Contact Us) ===== */}
     <header className="relative isolate overflow-hidden bg-gradient-to-br from-sky-500 via-slate-50 to-orange-100 px-4 pb-32 pt-16 text-center sm:px-6 sm:pb-40 sm:pt-24 lg:px-8">
  {/* blue glow: top-left corner */}
  <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-400/50 blur-3xl" />
  {/* orange glow: bottom-right corner */}
  <div className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-orange-200/20 blur-3xl" />

  {heroIcons.map((i) => (
    <span
      key={i.icon}
      aria-hidden="true"
      style={{ "--r": i.r, animationDelay: i.delay, transform: `rotate(${i.r})` }}
      className={`absolute ${i.pos} ${i.show} cursor-pointer items-center justify-center rounded-2xl bg-white/70 shadow-xl shadow-slate-300/60 backdrop-blur-sm animate-icon-wiggle hover:animate-icon-shake motion-reduce:animate-none motion-reduce:hover:animate-none ${
        i.big ? "h-12 w-12 text-3xl sm:h-16 sm:w-16 sm:text-4xl" : "h-12 w-12 text-3xl"
      }`}
    >
      {i.icon}
    </span>
  ))}

  <div className="relative mx-auto max-w-3xl">
    <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold
     uppercase tracking-[0.18em] text-orange-600 shadow-sm ring-1 ring-orange-100 backdrop-blur">
      <span aria-hidden="true">🏠</span> Real estate
    </span>

    <h1 className="mt-6 text-4xl font-black tracking-tight text-blue-800 sm:text-6xl lg:text-7xl">
      BANDHAN <span className="text-orange-500">REAL ESTATE</span>
    </h1>

    <p className="mx-auto mt-6 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
      Expert guidance. Seamless search. The perfect home.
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
        {/* ===== FLOATING PROPERTY CARDS ===== */}
        <section className="relative z-10 -mt-24 px-4 sm:-mt-28 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {propertyCards.map((c) => (
              <a
                key={c.title}
                href="/contactus"
                className="group flex flex-col rounded-3xl border border-blue-100 bg-white p-6 shadow-xl shadow-blue-900/10 transition duration-300 hover:-translate-y-1.5 hover:border-orange-300 hover:shadow-2xl hover:shadow-orange-500/20 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
              >
                <div
                  className="flex h-14 w-14 rotate-12 items-center justify-center rounded-2xl bg-orange-500 text-2xl shadow-lg shadow-orange-500/40 group-hover:animate-cart-shake motion-reduce:group-hover:animate-none"
                  aria-hidden="true"
                >
                  {c.icon}
                </div>
                <h2 className="mt-5 text-lg font-extrabold text-blue-900">{c.title}</h2>
                <p className="mt-1 text-sm font-medium leading-6 text-slate-600">{c.text}</p>
                <p className="mt-3 text-xs font-bold uppercase tracking-wide text-orange-500">
                  {c.hint} <span aria-hidden="true">→</span>
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* ===== WELCOME SECTION ===== */}
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:items-center md:gap-12">
            {/* TITLE BOX: Welcome to VNEX (blue) + Bandhan (orange) */}
            <div className="group relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-orange-50 via-white to-blue-50 p-8 shadow-xl shadow-blue-900/10 sm:p-12 md:order-2">
              <div className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full bg-blue-200/60 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-12 -right-10 h-48 w-48 rounded-full bg-orange-200/60 blur-2xl" />

              <div
                className="absolute right-5 top-5 flex h-14 w-14 rotate-12 items-center justify-center rounded-2xl bg-orange-500 text-3xl shadow-lg shadow-orange-500/40 group-hover:animate-cart-shake motion-reduce:group-hover:animate-none sm:right-8 sm:top-8 sm:h-16 sm:w-16"
                aria-hidden="true"
              >
                🏠
              </div>

              <div className="relative">
                <h2 className="font-black leading-[0.95] tracking-tight">
                  <span className="block text-3xl text-blue-500 sm:text-4xl">Welcome to</span>
                  <span className="mt-1 block text-6xl text-blue-500 sm:text-7xl lg:text-8xl">Bandhan</span>
                  <span className="relative inline-block text-5xl text-orange-500 sm:text-5xl lg:text-7xl">
                    Real Estate
                    <span className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-300" />
                  </span>
                </h2>

                <p className="mt-6 max-w-sm text-base font-medium leading-7 text-slate-600 sm:text-lg">
                  Find a place you can call home.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["Plots", "Flats", "Houses", "Shops", "Investment"].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-bold text-blue-700 shadow-sm sm:text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* ABOUT BOX: what VNEX Bandhan is and its benefits */}
            <div className="px-1 py-2 md:order-1 md:px-3">
              <h2 className="text-2xl font-extrabold text-blue-900 sm:text-3xl">
                Why Choose <span className="text-orange-500"> Bandhan Real Estate?</span>
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                A home is more than walls. It is where your family grows.
                Bandhan Real Estate helps you buy the right plot, flat, house or shop with
                honest advice and clear steps.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {benefits.map((b) => (
                  <div
                    key={b.title}
                    className="flex gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-2xl"
                      aria-hidden="true"
                    >
                      {b.icon}
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-blue-900">{b.title}</h3>
                      <p className="mt-0.5 text-sm leading-6 text-slate-600">{b.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="/contactus"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-400 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
              >
                Book a site visit <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* ===== BOTTOM BAND (same as Contact Us) ===== */}
    <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
  <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl border border-orange-100 bg-orange-50 p-8 text-gray-800 shadow-sm sm:flex-row sm:items-center sm:p-10">

    {/* Soft background decoration */}
    <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-orange-100/70 blur-2xl" />

    {/* Text content */}
    <div className="relative">
      <h2 className="text-2xl font-black text-blue-900 sm:text-3xl">
        Ready to find your home?
      </h2>

      <p className="mt-1 text-base font-medium text-gray-500">
        Talk to our team and find the right plot, flat, house or shop for you.
      </p>
    </div>

    {/* Contact button */}
    <a
      href="/contactus"
      className="relative inline-flex items-center gap-2 rounded-2xl bg-orange-500 px-7 py-3.5 text-base font-bold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
    >
      <span aria-hidden="true">🏠</span>
      Contact us
    </a>

  </div>
</section>  </main>

      <Footer />
      {isRegisterOpen && <RegisterForm onClose={() => setIsRegisterOpen(false)} />}
    </>
  );
}