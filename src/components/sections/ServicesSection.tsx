import Link from "next/link";
import { Snowflake, Wind, Flame, Thermometer, Settings, ShieldCheck, Wrench, AlertTriangle, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";

export default function ServicesSection() {
  const getIcon = (id: string) => {
    switch (id) {
      case "ac-repair":
        return Snowflake;
      case "ac-installation":
        return Wind;
      case "furnace-repair":
        return Flame;
      case "furnace-installation":
        return Thermometer;
      case "heat-pump":
        return Settings;
      case "indoor-air-quality":
        return ShieldCheck;
      case "maintenance":
        return Wrench;
      case "emergency-repair":
        return AlertTriangle;
      default:
        return Settings;
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
          <span className="text-xs font-black text-hvac-orange uppercase tracking-widest bg-hvac-orange/10 px-3 py-1 rounded-full self-center">
            Our Offerings
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-hvac-navy tracking-tight">
            Premium Heating & Cooling Services
          </h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            From emergency repairs to energy-efficient system upgrades, our certified experts deliver quality residential HVAC solutions tailored to Columbus homes.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {SERVICES.map((service) => {
            const Icon = getIcon(service.id);
            const isHeating = service.id.includes("furnace") || service.id === "emergency-repair";
            return (
              <div
                key={service.id}
                className="bg-hvac-light hover:bg-white border border-slate-100 hover:border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div>
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                    isHeating 
                      ? "bg-hvac-orange/10 text-hvac-orange group-hover:bg-hvac-orange group-hover:text-white" 
                      : "bg-hvac-blue/10 text-hvac-blue group-hover:bg-hvac-blue group-hover:text-white"
                  } transition-all duration-300`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-extrabold text-hvac-navy mb-2 group-hover:text-hvac-orange transition-colors">
                    {service.name}
                  </h3>

                  {/* Short Desc */}
                  <p className="text-xs text-slate-500 leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Learn More Link */}
                <Link
                  href={service.path}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-hvac-navy group-hover:text-hvac-blue transition-colors self-start"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
