const services = [
  { name: "VNEX Mart", category: "SHOP", 
    description: "Everyday essentials and daily needs at great value.",
     icon: "🛒", color: "from-blue-700 to-sky-500", iconBg: "bg-blue-50",
    link:"/VNEXMart" },
  { name: "VNEX Herbal", category: "WELLNESS",
     description: "Thoughtful natural care for a healthier lifestyle.", icon: "🌿", 
     color: "from-emerald-600 to-teal-400", iconBg: "bg-emerald-50",
    link:"/VNEXHerbal" },
  { name: "VNEX Holidays", category: "TRAVEL", 
    description: "Family-friendly holiday packages for memorable trips.", 
    icon: "✈️", color: "from-orange-500 to-amber-300", iconBg: "bg-orange-50",
  link:"/VNEXHoliday" },
  { name: "Bandhan Real Estate", category: "RELATIONSHIPS",
     description: "A space to build meaningful connections that last.", icon: "🤝", 
     color: "from-indigo-700 to-blue-500", iconBg: "bg-indigo-50"
    , link:"/VNEXBandhan" },
  { name: "BEEMA BAZAAR", category: "INSURANCE", 
    description: "Simple, dependable protection for you and your family.", 
    icon: "🛡️", color: "from-rose-500 to-orange-400", iconBg: "bg-rose-50",
  link:"/BEMABazaar" },
  { name: "More from VNEX", category: "ONE FAMILY, MANY SERVICES",
     description: "Explore a growing family of services from VNEX India.",
      icon: "✦",
       color: "from-blue-950 to-blue-700", iconBg: "bg-amber-50",
      link:"/moreaboutVNEX" },
];

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden
     bg-white px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-8">
      <div className="pointer-events-none absolute -left-36 top-16 
      h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-36 
      bottom-0 h-72 w-72 rounded-full bg-orange-100/60 blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600">
            <span className="h-2 w-2 rounded-full bg-orange-500" /> Discover VNEX
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-blue-900 sm:text-4xl lg:text-5xl">
            Our <span className="text-orange-500">Services</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
            A connected family of services for shopping, wellbeing, travel and more.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => (
            <article id={`service-${service.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`} key={service.name} className="group relative flex min-h-[280px] flex-col overflow-hidden rounded-[1.6rem] border border-slate-100 bg-white p-6 shadow-[0_12px_40px_-24px_rgba(30,64,175,0.3)] transition duration-300 hover:-translate-y-1.5 hover:border-blue-100 hover:shadow-[0_22px_50px_-24px_rgba(30,64,175,0.35)] sm:p-7">
              <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${service.color}`} />
              <div className="flex items-start justify-between">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${service.iconBg} text-3xl shadow-inner transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`} aria-hidden="true">{service.icon}</div>
                <span className="rounded-full bg-slate-50 px-3 py-1.5 text-[10px] font-extrabold tracking-[0.14em] text-slate-400">0{index + 1}</span>
              </div>
              <p className="mt-6 text-[10px] font-extrabold tracking-[0.18em] text-orange-500">{service.category}</p>
              <h3 className="mt-1 text-xl font-extrabold tracking-tight text-blue-950">{service.name}</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">{service.description}</p>
              <a href={service.link} className=" cursor-pointer mt-auto inline-flex w-fit items-center gap-2 pt-5 text-sm font-bold
               text-blue-700 transition-colors hover:text-orange-600 
               focus:outline-none focus-visible:underline">
                Read more <span className="transition-transform 
                group-hover:translate-x-1" aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


