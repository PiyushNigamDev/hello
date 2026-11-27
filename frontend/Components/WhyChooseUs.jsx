const reasons = [
  { number: "01", icon: "✦", title: "A family of services", text: "Bring everyday needs together across shopping, wellness, travel and protection." },
  { number: "02", icon: "♡", title: "People come first", text: "Thoughtful services designed around the needs of individuals and families." },
  { number: "03", icon: "↗", title: "Growing with you", text: "Explore a connected group of businesses built to make more possible." },
  { number: "04", icon: "⌂", title: "Convenience in one place", text: "Find useful services across one connected family of businesses." },
  { number: "05", icon: "◎", title: "Made for everyday life", text: "From daily shopping to travel and protection, explore services for real needs." },
  { number: "06", icon: "+", title: "Always growing", text: "Discover new ways VNEX India can support people and families." },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="relative overflow-hidden bg-white px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-10 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-orange-500" /> The VNEX difference
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-blue-900 sm:text-4xl">
            Why Choose <span className="text-orange-500">Us?</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
            One group bringing useful services together for people and families.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-10 lg:grid-cols-3">
          {reasons.map((reason) => (
            <article key={reason.number} className="group rounded-2xl border border-blue-100/80 bg-white p-6 shadow-[0_12px_35px_-28px_rgba(30,64,175,0.45)] transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-900/5 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-2xl font-bold text-orange-500 transition group-hover:bg-orange-500 group-hover:text-white">{reason.icon}</span>
                <span className="text-xs font-extrabold tracking-[0.16em] text-blue-200">{reason.number}</span>
              </div>
              <h3 className="mt-5 text-lg font-extrabold text-blue-950">{reason.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{reason.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

