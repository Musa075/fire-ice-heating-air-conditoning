import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/lib/constants";
import { 
  ShieldCheck, 
  Users, 
  Flame, 
  CheckCircle2,
  Calendar,
  Sparkles,
  Phone
} from "lucide-react";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "About Us | Fire & Ice Heating and Air Conditioning | Columbus",
  description: "Learn about Fire & Ice Heating and Air Conditioning. Providing Columbus, OH with expert heating and cooling services, NATE-certified techs, and honest HVAC solutions.",
  alternates: {
    canonical: "/about"
  }
};

const CORE_VALUES = [
  {
    title: "Uncompromising Quality",
    desc: "We perform installations and repairs strictly to manufacturer specifications and local codes. No shortcuts.",
    icon: <ShieldCheck className="w-5 h-5 text-hvac-blue" />
  },
  {
    title: "Honest Upfront Pricing",
    desc: "We offer flat-rate pricing guides before we start any repair work. You will never see surprise surcharges.",
    icon: <Sparkles className="w-5 h-5 text-hvac-orange" />
  },
  {
    title: "Certified HVAC Training",
    desc: "Our technicians undergo constant in-house training and hold NATE (industry-leading) credentials.",
    icon: <Users className="w-5 h-5 text-emerald-500" />
  }
];

const LEADERSHIP_TEAM = [
  {
    name: "Thomas Miller",
    role: "President & Founder",
    tag: "30+ Years HVAC Experience"
  },
  {
    name: "Marcus Vance",
    role: "Service Director",
    tag: "NATE Master Tech Certification"
  },
  {
    name: "Sarah Jenkins",
    role: "Operations Manager",
    tag: "Customer Dispatch Lead"
  }
];

export default function AboutPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-hvac-navy text-white overflow-hidden py-24 lg:py-32 flex items-center min-h-[55vh]">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: "url('/images/about_team.png')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-hvac-navy via-hvac-navy/90 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-hvac-navy via-transparent to-transparent"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 z-10 w-full relative">
          <div className="max-w-2xl flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-hvac-blue/20 border border-hvac-blue/30 px-3.5 py-1.5 rounded-full self-start text-hvac-blue text-xs font-black uppercase tracking-wider">
              <Users className="w-3.5 h-3.5" />
              <span>Meet Fire & Ice</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-100">
              Experienced HVAC Experts <span className="text-hvac-blue">in Columbus</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-xl">
              We started with a single mission: to raise the standard of home comfort services through honest craftsmanship, ongoing training, and NATE-certified expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Company Journey */}
      <section className="py-20 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="text-xs font-black text-hvac-orange uppercase tracking-widest block">Our Journey</span>
            <h2 className="text-2xl md:text-3xl font-black text-hvac-navy tracking-tight">
              A Higher Standard of Columbus HVAC Services
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              At Fire & Ice Heating and Air Conditioning, we believe homeowners deserve better. Too often, HVAC installations are rushed, and diagnostics are oversimplified, leading to repeated component failures and high heating and cooling bills.
            </p>
            <p className="text-sm text-slate-500 leading-relaxed">
              That's why we built our modern training lab, where our technicians log hundreds of hours troubleshooting real equipment failures. We don't just repair systems; we analyze system airflow, sizing configurations, and electric efficiency to address the root causes of home comfort problems.
            </p>
            
            <div className="flex flex-wrap gap-4 mt-2">
              <div className="bg-white border border-slate-100 shadow-md p-4 rounded-xl flex items-center gap-3">
                <span className="text-2xl font-black text-hvac-orange">1,250+</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-tight">5-Star Customer<br />Reviews</span>
              </div>
              <div className="bg-white border border-slate-100 shadow-md p-4 rounded-xl flex items-center gap-3">
                <span className="text-2xl font-black text-hvac-blue">100%</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-tight">Satisfaction<br />Guaranteed</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-hvac-navy via-slate-900 to-hvac-navy text-white p-6 md:p-8 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-hvac-orange/5 rounded-full blur-2xl pointer-events-none"></div>
            <h3 className="text-lg font-black text-white mb-4">Credentials & Trust</h3>
            
            <ul className="flex flex-col gap-4">
              {[
                "Licensed & Insured Ohio HVAC Contractor",
                "EPA-Certified for safe refrigerant handling",
                "NATE-certified technicians on staff",
                "Better Business Bureau (BBB) Accredited"
              ].map((cred, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs font-semibold text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-hvac-orange shrink-0 mt-0.5" />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-white/10 pt-6 mt-6 flex flex-col gap-3">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Direct Dispatch Hotline</span>
              <a 
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="text-xl font-black text-hvac-blue hover:text-hvac-orange transition-colors flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                <span>{BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-slate-100 py-20 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-black text-hvac-blue uppercase tracking-widest bg-hvac-blue/10 border border-hvac-blue/20 px-3.5 py-1.5 rounded-full inline-block mb-3">
              Our Beliefs
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-hvac-navy tracking-tight">
              The Principles That Guide Us
            </h2>
            <p className="text-xs md:text-sm text-slate-500 leading-relaxed mt-2">
              Every appointment, estimate, and call is guided by our core operational values.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CORE_VALUES.map((val, idx) => (
              <div 
                key={idx}
                className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-lg flex flex-col gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                  {val.icon}
                </div>
                <h3 className="font-extrabold text-base text-hvac-navy">{val.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-black text-hvac-orange uppercase tracking-widest bg-hvac-orange/10 border border-hvac-orange/20 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Our Leadership
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-hvac-navy tracking-tight">
            The Team Behind Fire & Ice
          </h2>
          <p className="text-xs md:text-sm text-slate-500 leading-relaxed mt-2">
            Meet the experienced leaders keeping Columbus families comfortable year-round.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {LEADERSHIP_TEAM.map((team, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-150 shadow-md text-center hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 font-extrabold text-lg mx-auto mb-4">
                {team.name.split(" ").map(n => n[0]).join("")}
              </div>
              <h3 className="font-extrabold text-base text-hvac-navy">{team.name}</h3>
              <p className="text-xs font-bold text-hvac-orange uppercase tracking-wider mt-0.5">{team.role}</p>
              <div className="border-t border-slate-100 pt-3 mt-4 text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                {team.tag}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA section */}
      <CTASection />
    </div>
  );
}
