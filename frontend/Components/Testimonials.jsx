import { useEffect, useState } from "react";

const testimonials = [
  { name: "Aarav Mehta", service: "VNEX Mart", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&h=160&q=80", quote: "Shopping for daily essentials feels simpler now. I found what I needed at a good value." },
  { name: "Ananya Rao", service: "VNEX Herbal", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&h=160&q=80", quote: "I enjoy having natural care options in one place. The experience has been easy to explore." },
  { name: "Kabir Singh", service: "VNEX Holidays", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&h=160&q=80", quote: "Planning a family break felt much less stressful. We found a package that suited our plans." },
  { name: "Meera Joshi", service: "BEEMA BAZAAR", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&h=160&q=80", quote: "The information was straightforward and helped me understand the protection options available." },
];

function Arrow({ direction, onClick }) {
  const previous = direction === "previous";
  return (
    <button type="button" onClick={onClick} aria-label={previous ? "Previous testimonial" : "Next testimonial"} className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-100 bg-white text-blue-800 shadow-sm transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {previous ? <path d="m15 18-6-6 6-6" /> : <path d="m9 18 6-6-6-6" />}
      </svg>
    </button>
  );
}

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = () => setIndex((current) => (current + 1) % testimonials.length);
  const previous = () => setIndex((current) => (current - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section id="testimonials" className="overflow-hidden bg-white px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600">
            <span className="h-2 w-2 rounded-full bg-orange-500" /> Customer stories
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-blue-900 sm:text-4xl">Kind words from our <span className="text-orange-500">community</span></h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">A few experiences from people exploring VNEX services.</p>
        </div>

        <div className="mt-8 flex items-center gap-3 sm:mt-10 sm:gap-5" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <div className="hidden sm:block"><Arrow direction="previous" onClick={previous} /></div>
          <div className="min-w-0 flex-1 overflow-hidden rounded-[1.75rem] shadow-lg">
            <div className="flex transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${index * 100}%)` }}>
              {testimonials.map((item) => (
                <article key={item.name} aria-hidden={testimonials[index].name !== item.name} className="w-full shrink-0 rounded-[1.75rem] border border-blue-100 bg-gradient-to-br from-white to-blue-50/70 p-6 text-center shadow-[0_18px_55px_-35px_rgba(30,64,175,0.35)] sm:px-12 sm:py-9">
                  <img src={item.photo} alt={item.name} loading="lazy" className="mx-auto h-20 w-20 rounded-full border-4 border-white object-cover shadow-lg shadow-blue-900/10 ring-1 ring-blue-100 sm:h-24 sm:w-24" />
                  <h3 className="mt-4 text-lg font-extrabold text-blue-950">{item.name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">{item.service}</p>
                  <div className="mt-3 flex justify-center gap-1 text-lg leading-none text-amber-400" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }, (_, star) => <span key={star} aria-hidden="true">★</span>)}
                  </div>
                  <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">“{item.quote}”</p>
                </article>
              ))}
            </div>
          </div>
          <div className="hidden sm:block"><Arrow direction="next" onClick={next} /></div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2">
          <div className="sm:hidden"><Arrow direction="previous" onClick={previous} /></div>
          {testimonials.map((item, dot) => (
            <button key={item.name} type="button" onClick={() => setIndex(dot)} aria-label={`Show testimonial from ${item.name}`} aria-current={index === dot ? "true" : undefined} className={`h-2.5 rounded-full transition-all duration-300 ${index === dot ? "w-8 bg-orange-500" : "w-2.5 bg-blue-200 hover:bg-blue-300"}`} />
          ))}
          <div className="sm:hidden"><Arrow direction="next" onClick={next} /></div>
        </div>
      </div>
    </section>
  );
}

