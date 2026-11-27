// // ServicesSlider.jsx — VNEX INDIA
// // 5 big 3D cards, moves by itself, arrows on both sides
// // Needs: React + Tailwind CSS

// import { useEffect, useState } from "react";

// const cards = [
//   {
//     name: "VNEX Mart",
//     tag: "Daily needs at the best price",
//     icon: "🛒",
//     face: "from-blue-700 via-blue-600 to-sky-500",
//     edge: "#1e3a8a",
//     title: "text-white",
//     text: "text-blue-50",
//     btn: "bg-orange-500 text-white hover:bg-orange-400",
//   },
//   {
//     name: "VNEX Herbal",
//     tag: "Natural care for a healthy life",
//     icon: "🌿",
//     face: "from-orange-500 via-orange-400 to-amber-400",
//     edge: "#c2410c",
//     title: "text-white",
//     text: "text-orange-50",
//     btn: "bg-blue-700 text-white hover:bg-blue-600",
//   },
//   {
//     name: "VNEX Holiday Package",
//     tag: "Easy and happy trips for the whole family",
//     icon: "✈️",
//     face: "from-white via-white to-orange-100",
//     edge: "#f97316",
//     title: "text-blue-800",
//     text: "text-slate-600",
//     btn: "bg-blue-700 text-white hover:bg-blue-600",
//   },
//   {
//     name: "VNEX Bandhan",
//     tag: "Strong bonds that last for life",
//     icon: "🤝",
//     face: "from-blue-600 via-blue-500 to-cyan-400",
//     edge: "#1e40af",
//     title: "text-white",
//     text: "text-blue-50",
//     btn: "bg-orange-500 text-white hover:bg-orange-400",
//   },
//   {
//     name: "VNEX Bema Bazaar",
//     tag: "Simple and safe insurance for you",
//     icon: "🛡️",
//     face: "from-orange-500 via-orange-400 to-amber-300",
//     edge: "#c2410c",
//     title: "text-white",
//     text: "text-orange-50",
//     btn: "bg-blue-700 text-white hover:bg-blue-600",
//   },
// ];

// const N = cards.length;

// // How far each side card sits from the center card
// function getSpacing(width) {
//   if (width < 640) return 0; // mobile: one card at a time
//   if (width < 1024) return 210; // tablet
//   return 290; // laptop and big screen
// }

// function Arrow({ side, onClick }) {
//   const isLeft = side === "left";
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       aria-label={isLeft ? "Previous card" : "Next card"}
//       className={`absolute top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-blue-700 text-white shadow-md transition-colors duration-200 hover:bg-orange-500 active:bg-orange-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 motion-reduce:transition-none sm:h-14 sm:w-14 ${
//         isLeft ? "left-2 sm:left-6" : "right-2 sm:right-6"
//       }`}
//     >
//       <svg
//         viewBox="0 0 24 24"
//         className="h-6 w-6"
//         fill="none"
//         stroke="currentColor"
//         strokeWidth="3"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         aria-hidden="true"
//       >
//         {isLeft ? <path d="M15 5 L8 12 L15 19" /> : <path d="M9 5 L16 12 L9 19" />}
//       </svg>
//     </button>
//   );
// }

// export default function ServicesSlider() {
//   const [index, setIndex] = useState(0);
//   const [paused, setPaused] = useState(false);
//   const [spacing, setSpacing] = useState(290);
//   const [touchX, setTouchX] = useState(null);

//   const next = () => setIndex((i) => (i + 1) % N);
//   const prev = () => setIndex((i) => (i - 1 + N) % N);

//   // Fit the slider to the screen size
//   useEffect(() => {
//     const update = () => setSpacing(getSpacing(window.innerWidth));
//     update();
//     window.addEventListener("resize", update);
//     return () => window.removeEventListener("resize", update);
//   }, []);

//   // Move by itself every 3.5 seconds (stops on hover, or if the user wants less motion)
//   useEffect(() => {
//     const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//     if (paused || calm) return;
//     const timer = setInterval(next, 3500);
//     return () => clearInterval(timer);
//   }, [paused]);

//   // Swipe on phone
//   const onTouchEnd = (e) => {
//     if (touchX === null) return;
//     const diff = e.changedTouches[0].clientX - touchX;
//     if (diff > 50) prev();
//     if (diff < -50) next();
//     setTouchX(null);
//   };

//   return (
//     <section className="overflow-hidden bg-gradient-to-b from-white via-blue-50 to-white py-8 sm:py-10">
//       <div className="mx-auto max-w-3xl px-4 text-center">
//         <h2 className="text-2xl font-extrabold text-blue-800 sm:text-3xl">
//           One family, many <span className="text-orange-500">services</span>
//         </h2>
//         <p className="mt-2 text-sm text-slate-600 sm:text-base">
//           Shop, stay healthy, travel and stay safe with VNEX INDIA.
//         </p>
//       </div>

//       <div
//         className="relative mx-auto mt-6 h-[360px] max-w-6xl"
//         style={{ perspective: "1300px" }}
//         onMouseEnter={() => setPaused(true)}
//         onMouseLeave={() => setPaused(false)}
//         onFocus={() => setPaused(true)}
//         onBlur={() => setPaused(false)}
//         onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
//         onTouchEnd={onTouchEnd}
//         role="region"
//         aria-roledescription="carousel"
//         aria-label="VNEX INDIA services"
//       >
//         {cards.map((c, i) => {
//           // -2, -1, 0, 1, 2 : place of this card from the center
//           const pos = ((i - index + N + Math.floor(N / 2)) % N) - Math.floor(N / 2);
//           const abs = Math.abs(pos);
//           const isCenter = pos === 0;
//           const visible = spacing === 0 ? isCenter : abs <= 2;

//           return (
//             <div
//               key={c.name}
//               onClick={() => !isCenter && setIndex(i)}
//               aria-hidden={!isCenter}
//               className="absolute left-1/2 top-3 h-[300px] w-[250px] -ml-[125px] cursor-pointer transition-all duration-700 ease-out motion-reduce:transition-none sm:w-[270px] sm:-ml-[135px]"
//               style={{
//                 transformStyle: "preserve-3d",
//                 transform: `translateX(${pos * spacing}px) translateZ(${-abs * 140}px) rotateY(${-pos * 38}deg) scale(${isCenter ? 1.05 : 0.92})`,
//                 opacity: visible ? (isCenter ? 1 : abs === 1 ? 0.9 : 0.45) : 0,
//                 zIndex: 10 - abs,
//                 pointerEvents: visible ? "auto" : "none",
//               }}
//             >
//               <div
//                 className={`relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${c.face} px-5 pb-5 pt-5 text-center`}
//                 style={{
//                   boxShadow: `0 10px 0 0 ${c.edge}, 0 26px 40px -12px rgba(30, 58, 138, 0.5)`,
//                 }}
//               >
//                 {/* Shiny glass light on the card */}
//                 <div className="pointer-events-none absolute -left-12 -top-20 h-56 w-80 -rotate-[20deg] bg-white/25 blur-2xl" />
//                 <div className="pointer-events-none absolute -bottom-20 -right-16 h-48 w-48 rounded-full bg-white/10 blur-xl" />

//                 {/* Round icon */}
//                 <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-5xl shadow-[0_8px_0_0_rgba(0,0,0,0.12),0_18px_30px_-8px_rgba(0,0,0,0.35)]">
//                   <span aria-hidden="true">{c.icon}</span>
//                 </div>

//                 <div className="relative">
//                   <h3 className={`text-xl font-extrabold leading-tight ${c.title}`}>
//                     {c.name}
//                   </h3>
//                   <p className={`mx-auto mt-1 max-w-[210px] text-sm font-medium ${c.text}`}>
//                     {c.tag}
//                   </p>
//                 </div>

//                 <button
//                   type="button"
//                   tabIndex={isCenter ? 0 : -1}
//                   className={`relative rounded-full px-6 py-2 text-base font-bold transition-colors duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/70 motion-reduce:transition-none ${c.btn}`}
//                 >
//                   Explore now
//                 </button>
//               </div>
//             </div>
//           );
//         })}

//         <Arrow side="left" onClick={prev} />
//         <Arrow side="right" onClick={next} />
//       </div>

//       {/* Dots */}
//       <div className="mt-3 flex justify-center gap-2">
//         {cards.map((c, i) => (
//           <button
//             key={c.name}
//             type="button"
//             onClick={() => setIndex(i)}
//             aria-label={`Show ${c.name}`}
//             className={`h-3 rounded-full transition-all duration-300 motion-reduce:transition-none ${
//               i === index ? "w-8 bg-orange-500" : "w-3 bg-blue-200 hover:bg-blue-300"
//             }`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }