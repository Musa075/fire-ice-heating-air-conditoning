import { CheckCircle2, ShieldCheck, Flame, Wrench } from "lucide-react";
import Link from "next/link";

export default function MembershipSection() {
  const benefits = [
    "Two premium maintenance visits per year (Spring AC & Fall Furnace)",
    "Priority scheduling - jump to the front of the line during peak seasons",
    "15% discount on all heating and cooling repairs",
    "Zero breakdown warranty - if it breaks after service, diagnostic is free",
    "Extended system lifespan and lowered monthly utility bills"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Column: Image with details */}
          <div className="lg:col-span-6 order-2 lg:order-1 relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl border-4 border-white">
              <img
                src="/images/furnace_maintenance.png"
                alt="Modern heating furnace installation in a home utility room"
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-hvac-navy/40 to-transparent"></div>
            </div>
            {/* Visual badge */}
            <div className="absolute top-4 right-4 bg-hvac-navy text-white text-[10px] font-black uppercase tracking-wider py-1.5 px-3 rounded-lg border border-white/10 flex items-center gap-1.5 shadow-md">
              <ShieldCheck className="w-3.5 h-3.5 text-hvac-blue" />
              <span>Safety Certified</span>
            </div>
          </div>

          {/* Right Column: Benefits list & Pricing Card */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-black text-hvac-orange uppercase tracking-widest bg-hvac-orange/10 px-3 py-1 rounded-full self-start">
                Preventative Maintenance
              </span>
              <h2 className="text-3xl font-black text-hvac-navy tracking-tight leading-tight">
                Fire & Ice Maintenance Agreements
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Avoid sudden breakdowns and keep your manufacturer warranties valid. Our Comfort Club membership guarantees peace of mind and savings on parts and repairs.
              </p>
            </div>

            <ul className="flex flex-col gap-3">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-hvac-blue shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-slate-700 leading-normal">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Price Callout */}
            <div className="bg-hvac-light rounded-2xl p-5 border border-slate-200/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-2">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Comfort Club Membership</span>
                <span className="text-xl font-black text-hvac-navy mt-1">Starting at <span className="text-2xl text-hvac-orange">$15</span>/mo</span>
              </div>
              <Link
                href="/contact"
                className="w-full sm:w-auto bg-hvac-navy hover:bg-hvac-navy/95 text-white font-extrabold text-xs py-3 px-6 rounded-xl transition-all text-center"
              >
                Join the Club
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
