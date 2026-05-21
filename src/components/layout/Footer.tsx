import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Flame, Snowflake, Shield } from "lucide-react";
import { BUSINESS_INFO, SERVICES, CITIES } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-hvac-navy text-slate-300 border-t border-white/10 mt-auto">
      {/* Upper Info Grid */}
      <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Column 1: Brand & Bio */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex relative">
              <Flame className="w-7 h-7 text-hvac-orange absolute -top-1 -left-1" />
              <Snowflake className="w-7 h-7 text-hvac-blue relative z-10 translate-x-2 translate-y-1" />
            </div>
            <div className="flex flex-col ml-3">
              <span className="text-white font-extrabold text-lg leading-none">
                FIRE <span className="text-hvac-orange">&</span> ICE
              </span>
              <span className="text-hvac-blue text-[9px] font-bold tracking-widest mt-0.5">
                HEATING & COOLING
              </span>
            </div>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            Providing Columbus homeowners with honest, top-tier heating and air conditioning installations, repairs, and seasonal maintenance. Your home comfort is our guarantee.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-hvac-orange hover:text-white transition-colors"
              aria-label="Facebook"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-hvac-blue hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-hvac-blue hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col gap-5">
          <h3 className="text-white font-bold text-base uppercase tracking-wider relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-hvac-orange pb-2">
            Quick Links
          </h3>
          <ul className="grid grid-cols-1 gap-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-hvac-blue transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-hvac-blue transition-colors">About Us</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-hvac-blue transition-colors">Our Services</Link>
            </li>
            <li>
              <Link href="/financing" className="hover:text-hvac-blue transition-colors">Financing Plans</Link>
            </li>
            <li>
              <Link href="/reviews" className="hover:text-hvac-blue transition-colors">Customer Reviews</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-hvac-blue transition-colors">Contact & Booking</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Service Areas */}
        <div className="flex flex-col gap-5">
          <h3 className="text-white font-bold text-base uppercase tracking-wider relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-hvac-blue pb-2">
            Service Areas
          </h3>
          <ul className="grid grid-cols-2 gap-2 text-xs">
            {CITIES.map((city) => (
              <li key={city.id}>
                <Link
                  href={`/service-areas/${city.id}`}
                  className="hover:text-hvac-orange transition-colors"
                >
                  {city.name}, OH
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact & Hours */}
        <div className="flex flex-col gap-5">
          <h3 className="text-white font-bold text-base uppercase tracking-wider relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-hvac-orange pb-2">
            Get In Touch
          </h3>
          <ul className="flex flex-col gap-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-hvac-orange shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Call 24/7 Support</span>
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-white font-bold hover:text-hvac-orange transition-colors">
                  {BUSINESS_INFO.phone}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-hvac-blue shrink-0 mt-0.5" />
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-hvac-blue transition-colors"
              >
                {BUSINESS_INFO.address}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-hvac-blue shrink-0 mt-0.5" />
              <a href={`mailto:${BUSINESS_INFO.email}`} className="text-slate-300 hover:text-hvac-blue transition-colors">
                {BUSINESS_INFO.email}
              </a>
            </li>
            <li className="flex items-start gap-3 border-t border-white/5 pt-3">
              <Clock className="w-5 h-5 text-hvac-orange shrink-0 mt-0.5" />
              <span className="text-xs text-slate-400 leading-relaxed">{BUSINESS_INFO.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Certifications & Copyright */}
      <div className="bg-slate-950 py-8 text-xs border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap items-center gap-6 justify-center md:justify-start">
            <span className="flex items-center gap-1.5 text-slate-400">
              <Shield className="w-4 h-4 text-hvac-blue" /> Licensed & Insured (Lic #HV.49210)
            </span>
            <span className="text-slate-600">|</span>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-slate-600">|</span>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
          <p className="text-slate-500 text-center md:text-right">
            &copy; {currentYear} {BUSINESS_INFO.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
