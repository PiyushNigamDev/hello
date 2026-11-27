import { useEffect, useState } from "react";

const cards = [
  { name: "VNEX Mart", tag: "Daily needs at the best price", icon: "🛒",
     face: "from-blue-700 to-sky-500", accent: "bg-orange-500", label: "EVERYDAY ESSENTIALS", link:"/VNEXMart" },
  { name: "VNEX Herbal", tag: "Natural care for a healthy life", icon: "🌿",
     face: "from-emerald-600 to-teal-400", accent: "bg-blue-700", 
     label: "NATURAL WELLNESS",link:"/VNEXHerbal" },
  { name: "VNEX Holiday Package", tag: "Easy and happy trips for the whole family",
     icon: "✈️", face: "from-orange-500 to-amber-300", accent: "bg-blue-700",
      label: "TRAVEL TOGETHER",link:"/VNEXHoliday" },
  { name: "BANDHAN REAL ESTATE", tag: "Strong bonds that last for life", icon: "🤝", 
    face: "from-indigo-700 to-blue-500", accent: "bg-orange-500", label: "BUILT ON TRUST",
  link:"/VNEXBandhan" },
  { name: "BEEMA BAZAAR", tag: "Simple and safe insurance for you", 
    icon: "🛡️", face: "from-rose-500 to-orange-400", 
    accent: "bg-blue-700", 
    label: "PROTECTION FOR ALL", link:"/BEMABazaar" },
];

const N = cards.length;

function getSpacing(width) {
  if (width < 640) return 0;
  if (width < 1024) return 260;
  return 340;
}

function Arrow({ side, onClick }) {
  const isLeft = side === "left";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isLeft ? "Previous service" : "Next service"}
      className={`absolute top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-blue-100 bg-white text-orange-500 shadow-lg shadow-blue-900/10 transition hover:scale-105 hover:border-orange-200 hover:bg-orange-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200 motion-reduce:transition-none sm:h-12 sm:w-12 ${
        isLeft ? "left-2 sm:left-6" : "right-2 sm:right-6"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {isLeft ? <path d="M15 5 L8 12 L15 19" /> : <path d="M9 5 L16 12 L9 19" />}
      </svg>
    </button>
  );
}

export default function Slider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [spacing, setSpacing] = useState(340);
  const [touchX, setTouchX] = useState(null);

  const next = () => setIndex((i) => (i + 1) % N);
  const prev = () => setIndex((i) => (i - 1 + N) % N);

  useEffect(() => {
    const update = () => setSpacing(getSpacing(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(next, 2000);
    return () => clearInterval(timer);
  }, [paused]);

  const onTouchEnd = (event) => {
    if (touchX === null) return;
    const diff = event.changedTouches[0].clientX - touchX;
    if (diff > 50) prev();
    if (diff < -50) next();
    setTouchX(null);
  };

  return (
    <section className="overflow-hidden bg-gradient-to-b from-white via-blue-50/70 to-white pb-6 pt-10 sm:pb-8 sm:pt-14">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-orange-600 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-orange-500" /> One Platform, many services
        </span>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-blue-900 sm:text-4xl">
          Find What You Need, <span className="text-orange-500">All In One Place.</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
          Shop, stay healthy, travel and stay protected with VNEX INDIA.
        </p>
      </div>

      <div
        className="relative mx-auto mt-8 h-[370px] max-w-7xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={(event) => setTouchX(event.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
        role="region"
        aria-roledescription="carousel"
        aria-label="VNEX services"
      >
        {cards.map((card, i) => {
          const pos = ((i - index + N + Math.floor(N / 2)) % N) - Math.floor(N / 2);
          const distance = Math.abs(pos);
          const isActive = pos === 0;
          const visible = spacing === 0 ? isActive : distance <= 1;

          return (
            <article
              key={card.name}
              onClick={() => !isActive && setIndex(i)}
              aria-hidden={!isActive}
              className="absolute left-1/2 top-3 h-[330px] w-[276px] -ml-[138px] cursor-pointer transition-all duration-500 ease-out motion-reduce:transition-none sm:w-[310px] sm:-ml-[155px]"
              style={{
                transform: `translateX(${pos * spacing}px) scale(${isActive ? 1 : 0.92})`,
                opacity: visible ? (isActive ? 1 : 0.48) : 0,
                zIndex: 10 - distance,
                pointerEvents: visible ? "auto" : "none",
              }}
            >
              <div className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white bg-white text-left shadow-[0_18px_55px_-24px_rgba(30,64,175,0.35)] ring-1 ring-blue-950/5 transition-shadow duration-300 hover:shadow-[0_24px_65px_-24px_rgba(30,64,175,0.45)]">
                <div className={`relative h-[145px] overflow-hidden bg-gradient-to-br ${card.face}`}>
                  <div className="absolute -right-8 -top-12 h-44 w-44 rounded-full border-[24px] border-white/10" />
                  <div className="absolute -bottom-20 -left-6 h-40 w-40 rounded-full bg-white/10 blur-sm" />
                  <div className="relative flex h-full items-center justify-between px-7">
                    <div className="max-w-[150px]">
                      <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-extrabold tracking-[0.16em] text-white backdrop-blur-sm">{card.label}</span>
                      <p className="mt-3 text-sm font-medium text-white/90">Discover the VNEX difference</p>
                    </div>
                    <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-2xl border border-white/40 bg-white/20 text-4xl shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105" aria-hidden="true">
                      {card.icon}
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col px-7 pb-6 pt-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">VNEX service</p>
                      <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-blue-950">{card.name}</h3>
                    </div>
                    <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700" aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M7 7h10v10" /></svg>
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-5 text-slate-600">{card.tag}</p>

         <a
  href={card.link}
  tabIndex={isActive ? 0 : -1}
  className={`mt-auto inline-flex w-fit items-center gap-2 rounded-full ${card.accent} 
  px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-900/10 transition
   hover:-translate-y-0.5 hover:shadow-lg
    focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200`}
>
  Explore service <span aria-hidden="true">→</span>
</a>       </div>
              </div>
            </article>
          );
        })}

        <Arrow side="left" onClick={prev} />
        <Arrow side="right" onClick={next} />
      </div>

      <div className="mt-1 flex items-center justify-center gap-2">
        {cards.map((card, i) => (
          <button
            key={card.name}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show ${card.name}`}
            aria-current={i === index ? "true" : undefined}
            className={`h-2 rounded-full transition-all duration-300 motion-reduce:transition-none ${i === index ? "w-8 bg-orange-500" : "w-2 bg-blue-200 hover:bg-blue-300"}`}
          />
        ))}
      </div>
    </section>
  );
}


