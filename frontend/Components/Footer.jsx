const quickLinks = [
  ["Home", "/"],
  ["Our Services", "#services"],
  ["Why Choose Us", "#why-choose-us"],
  ["Our Vision & Mission", "#vision-mission"],
  ["Testimonials", "#testimonials"],
];

const serviceLinks = [
  ["VNEX Mart", "/VNEXMart"],
  ["VNEX Herbal", "/VNEXHerbal"],
  ["VNEX Holidays", "/VNEXHoliday"],
  ["VNEX Bandhan", "/VNEXBandhan"],
  ["BEEMA BAZAAR", "/BEMABazaar"],
  ["More from VNEX", "/moreaboutVNEX"],
];

import vnexIndiaLogo from "../src/assets/VNEX_INDIA_LOGO1.png";

function FooterLink({ href, children }) {
  return <a href={href} className="text-sm text-blue-100/75 transition hover:text-orange-300 focus:outline-none focus-visible:underline">{children}</a>;
}

export default function Footer() {
  return (
    <footer id="contact" className="bg-blue-950 text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-8 lg:py-14">
        <div>
          <a href="/" aria-label="VNEX India home" className="inline-flex rounded-xl bg-white
           p-2.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300">
            <img src={vnexIndiaLogo} alt="VNEX India Group of Companies" className="h-15 w-auto max-w-[220px] object-contain [clip-path:inset(0_0_2px_2px)]" />
          </a>
          <p className="mt-4 max-w-xs text-sm leading-6 text-blue-100/75">One family of services, creating more ways to learn, grow and move forward.</p>
          <ul className="mt-5 space-y-2.5">
            <li className="flex items-center gap-2.5 text-xs font-medium text-blue-100/80"><span className="text-orange-300" aria-hidden="true">&#x2726;</span> Services for everyday needs</li>
            <li className="flex items-center gap-2.5 text-xs font-medium text-blue-100/80"><span className="text-orange-300" aria-hidden="true">&#x2726;</span> A connected family of businesses</li>
            <li className="flex items-center gap-2.5 text-xs font-medium text-blue-100/80"><span className="text-orange-300" aria-hidden="true">&#x2726;</span> Focused on people and families</li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-white">Quick Links</h2>
          <ul className="mt-5 space-y-3">
            {quickLinks.map(([label, href]) => <li key={href}><FooterLink href={href}>{label}</FooterLink></li>)}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-white">Our Services</h2>
          <ul className="mt-5 space-y-3">
            {serviceLinks.map(([label, href]) => <li key={href}><FooterLink href={href}>{label}</FooterLink></li>)}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-white">Address &amp; Message</h2>
          <div className="mt-5 flex gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300" aria-hidden="true">&#x2316;</span>
            <div>
              <h3 className="text-sm font-bold text-white">Company Address</h3>
              <p className="mt-1 text-sm leading-5 text-blue-100/70">Address details will be added soon.</p>
            </div>
          </div>
          <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.06] p-3">
            <h3 className="flex items-center gap-2 text-sm font-bold text-white"><span className="text-orange-300" aria-hidden="true">&#x2709;</span> Send us a message</h3>
            <p className="mt-1.5 text-xs leading-5 text-blue-100/70">Have a question or feedback? We’d love to hear from you and help you explore VNEX services.</p>
            <label className="mt-3 block">
              <span className="sr-only">Write your message</span>
              <textarea name="message" rows="2" placeholder="Write your message..." className="w-full resize-none rounded-lg border border-white/15 bg-blue-950/40 px-3 py-2 text-sm text-white placeholder:text-blue-100/50 outline-none transition focus:border-orange-300 focus:ring-2 focus:ring-orange-300/30" />
            </label>
            <button type="button" className="mt-2 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-orange-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-200">Send <span aria-hidden="true">&#x2192;</span></button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-blue-950/60 px-4 py-3 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-1 text-center text-xs text-blue-100/65 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} VNEX India. All rights reserved.</p>
          <p>Powered by <span className="font-bold text-white">VNEX INDIA</span></p>
        </div>
      </div>
    </footer>
  );
}







