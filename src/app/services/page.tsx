import type { Metadata } from "next";
import Link from "next/link";
import { 
  SERVICES, 
  BUSINESS_INFO 
} from "@/lib/constants";
import { 
  Flame, 
  Snowflake, 
  Wrench, 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  ArrowRight,
  Phone,
  HelpCircle,
  CheckCircle2
} from "lucide-react";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Professional Heating & Cooling Services | Columbus OH | Fire & Ice",
  description: "Browse our premium HVAC services in Columbus, OH. Air conditioning repair, furnace installation, heat pumps, seasonal maintenance, and 24/7 emergency service.",
  alternates: {
    canonical: "/services"
  }
};

// Maps service IDs to descriptive react icons
const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "ac-repair": <Snowflake className="w-6 h-6 text-hvac-blue" />,
  "ac-installation": <ShieldCheck className="w-6 h-6 text-hvac-blue" />,
  "furnace-repair": <Flame className="w-6 h-6 text-hvac-orange" />,
  "furnace-installation": <Wrench className="w-6 h-6 text-hvac-orange" />,
  "heat-pump": <Wrench className="w-6 h-6 text-teal-500" />,
  "indoor-air-quality": <Sparkles className="w-6 h-6 text-purple-500" />,
  "maintenance": <Clock className="w-6 h-6 text-emerald-500" />,
  "emergency-repair": <Phone className="w-6 h-6 text-rose-500 animate-pulse" />
};

export default function ServicesPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-hvac-navy via-slate-900 to-hvac-navy text-white py-20 md:py-28 overflow-hidden text-center">
        {/* Glow overlay */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-hvac-blue/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-hvac-orange/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="text-xs font-black text-hvac-blue uppercase tracking-widest bg-hvac-blue/20 border border-hvac-blue/30 px-4 py-1.5 rounded-full inline-block mb-4">
            Our Offerings
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-100">
            HVAC Services <span className="text-hvac-blue">You Can Depend On</span>
          </h1>
          <p className="text-base md:text-lg text-slate-300 leading-relaxed mt-4 max-w-2xl mx-auto">
            From emergency repairs in freezing winters to premium energy-efficient installs in humid summers, Fire & Ice keeps Columbus comfortable year-round.
          </p>
        </div>
      </section>

      {/* Services Grid Catalog */}
      <section className="py-20 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const icon = SERVICE_ICONS[service.id] || <Wrench className="w-6 h-6 text-slate-500" />;
            
            return (
              <div 
                key={service.id}
                className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform duration-300">
                      {icon}
                    </div>
                    <h2 className="text-lg font-black text-hvac-navy group-hover:text-hvac-orange transition-colors">
                      {service.name}
                    </h2>
                  </div>

                  {/* Description */}
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Bullet points */}
                  <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Key Highlights</h3>
                  <ul className="flex flex-col gap-2.5 mb-8">
                    {service.features.slice(0, 3).map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Detail Link */}
                <Link
                  href={service.path}
                  className="w-full text-center font-extrabold text-xs py-3.5 px-6 rounded-xl bg-slate-50 hover:bg-hvac-orange hover:text-white border border-slate-200 hover:border-transparent text-slate-700 transition-all flex items-center justify-center gap-2 group-hover:shadow-md"
                >
                  <span>Explore Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Emergency Hotline Banner */}
      <section className="bg-rose-950 border-y border-rose-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center animate-bounce">
            <Phone className="w-6 h-6 fill-current" />
          </div>
          <h2 className="text-2xl font-black">HVAC Breakdown? Call Our Emergency Dispatch</h2>
          <p className="text-sm text-rose-200 leading-relaxed max-w-xl">
            We provide fast, NATE-certified emergency AC repair and heating repair 24 hours a day, 365 days a year. Don't wait in unsafe indoor temperatures.
          </p>
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="bg-rose-600 hover:bg-rose-500 text-white font-extrabold px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-rose-950/50 mt-2 text-sm"
          >
            Call Emergency Dispatch: {BUSINESS_INFO.phone}
          </a>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 max-w-4xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <HelpCircle className="w-10 h-10 text-hvac-orange mx-auto mb-3" />
          <h2 className="text-2xl md:text-3xl font-black text-hvac-navy tracking-tight">
            HVAC Service Questions
          </h2>
          <p className="text-xs md:text-sm text-slate-500 leading-relaxed mt-2">
            Find answers to common questions about scheduling, pricing, and services.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {[
            {
              q: "Do you offer diagnostic estimates?",
              a: "Yes. We offer standard visual troubleshooting and diagnostic visits. Our technicians inspect the equipment, identify the fault, and provide a firm, upfront flat-rate price quote for repair before any work begins."
            },
            {
              q: "How can I schedule a regular maintenance tune-up?",
              a: "You can book easily online via our Contact page or call our dispatch desk. We recommend booking spring AC checkups in March-May and winter furnace tuneups in September-November."
            },
            {
              q: "What brands of heating and cooling equipment do you service?",
              a: "We service and repair all major brands, including Carrier, Trane, Lennox, Rheem, Goodman, Daikin, Bryant, and Ruud. Our service vans are stocked with common OEM replacement parts for speedy repairs."
            }
          ].map((faq, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md">
              <h4 className="font-extrabold text-sm text-hvac-navy mb-2">{faq.q}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <CTASection />
    </div>
  );
}
