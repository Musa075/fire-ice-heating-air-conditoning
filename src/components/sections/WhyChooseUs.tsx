import Image from "next/image";
import { CheckCircle2, ShieldCheck, Heart, UserCheck, Flame } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function WhyChooseUs() {
  const points = [
    {
      icon: ShieldCheck,
      title: "NATE-Certified Technicians",
      desc: "Our installers and repair experts undergo continuous training to solve any HVAC problem."
    },
    {
      icon: Heart,
      title: "Family-Owned, Locally Focused",
      desc: "We serve Columbus neighborhoods with the care and integrity of a local family business."
    },
    {
      icon: UserCheck,
      title: "Honest, Flat-Rate Pricing",
      desc: "You will always approve the repair price before we begin. No hidden fees, ever."
    },
    {
      icon: CheckCircle2,
      title: "100% Satisfaction Guarantee",
      desc: "We stand behind all of our repairs and installations with industry-leading warranties."
    }
  ];

  return (
    <section className="py-20 bg-hvac-light relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column: Text & Points */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-black text-hvac-orange uppercase tracking-widest bg-hvac-orange/10 px-3 py-1 rounded-full self-start">
                Why Fire & Ice
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-hvac-navy tracking-tight leading-tight">
                Columbus Heating & Cooling Specialists Dedicated to Your Comfort
              </h2>
            </div>
            
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              We aren't just another corporate HVAC chain. We are local professionals committed to keeping your family safe, healthy, and comfortable. We prioritize rapid dispatch, transparent communication, and premium equipment.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
              {points.map((point, idx) => {
                const Icon = point.icon;
                return (
                  <div key={idx} className="flex gap-3">
                    <Icon className="w-5 h-5 text-hvac-orange shrink-0 mt-0.5" />
                    <div className="flex flex-col gap-1">
                      <h4 className="text-sm font-extrabold text-hvac-navy">{point.title}</h4>
                      <p className="text-xs text-slate-500 leading-normal">{point.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Imagery & Metrics overlay */}
          <div className="relative">
            {/* Main Image Container */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl border-4 border-white">
              <img 
                src="/images/service_compressor.png" 
                alt="HVAC service technician working on an AC unit" 
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-hvac-navy/30 to-transparent"></div>
            </div>

            {/* Accent orange decoration */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-hvac-orange/10 rounded-full blur-xl -z-10"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-hvac-blue/10 rounded-full blur-2xl -z-10"></div>

            {/* Floating Metric Card */}
            <div className="absolute -bottom-6 -left-6 md:left-6 bg-white rounded-xl shadow-xl p-5 border border-slate-100 flex items-center gap-4 max-w-[240px]">
              <div className="w-12 h-12 rounded-lg bg-hvac-blue/10 flex items-center justify-center shrink-0">
                <Flame className="w-6 h-6 text-hvac-blue" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-hvac-navy leading-none">4.9/5</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">Google Customer Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
