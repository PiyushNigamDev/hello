const steps = [
  { number: "01", title: "Learn", text: "Gain useful knowledge and confidence." },
  { number: "02", title: "Build skills", text: "Develop skills for new opportunities." },
  { number: "03", title: "Create opportunity", text: "Put knowledge and skills into action." },
  { number: "04", title: "Grow prosperity", text: "Build income and a more secure future." },
];

export default function VisionMission() {
  return (
    <section id="vision-mission" className="relative overflow-hidden bg-white px-4 py-16 text-blue-950 sm:px-6 sm:py-20 lg:px-8">
      <div className="pointer-events-none absolute -right-28 -top-32 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-28 h-96 w-96 rounded-full bg-orange-500/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600">
            <span className="h-2 w-2 rounded-full bg-orange-500" /> The path forward
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-blue-900 sm:text-4xl lg:text-5xl">
            Our Vision <span className="text-orange-500">&amp; Mission</span>
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            We envision a future where everyone can learn, grow their abilities, and create a better life for themselves and their families.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
          {steps.map((step, index) => (
            <article key={step.number} className={`relative rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_12px_35px_-28px_rgba(30,64,175,0.45)] transition duration-300 hover:border-orange-200 hover:shadow-lg hover:shadow-blue-900/5 sm:p-6 ${index === 0 ? "lg:mt-[5.25rem]" : ""} ${index === 1 ? "lg:mt-14" : ""} ${index === 2 ? "lg:mt-7" : ""}`}>
              <div className="flex items-center justify-between ">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-400 text-sm font-black text-blue-950">{step.number}</span>
                {index < steps.length - 1 && <span className="hidden text-2xl font-light text-orange-500 lg:block" aria-hidden="true">↗</span>}
              </div>
              <h3 className="mt-5 text-lg font-extrabold text-blue-950">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 to-amber-400 p-[1px] lg:mt-10">
          <div className="flex flex-col gap-5 rounded-[calc(1.5rem-1px)] bg-blue-900/95 p-6 sm:p-8 md:flex-row md:items-center md:justify-between md:gap-8 md:p-10">
            <div className="max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-300">Our Mission</p>
              <h3 className="mt-3 text-2xl font-black leading-tight text-white sm:text-3xl">Help everyone gain skills, knowledge, and the means to build financial wellbeing.</h3>
              <p className="mt-3 text-sm leading-6 text-blue-100">
                That is the purpose behind the opportunities VNEX INDIA aims to create.</p>
            </div>
            <div className="flex h-16 w-16 shrink-0 items-center justify-center self-start rounded-2xl bg-orange-400/15 text-3xl text-orange-300 md:self-center" aria-hidden="true">✦</div>
          </div>
        </div>
      </div>
    </section>
  );
}



