import Link from "next/link";
import { MapPin, ArrowRight, Shield } from "lucide-react";
import { CITIES, BUSINESS_INFO } from "@/lib/constants";

export default function ServiceAreaGrid() {
  return (
    <section className="py-20 bg-hvac-light">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text & Local trust Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-black text-hvac-blue uppercase tracking-widest bg-hvac-blue/10 px-3 py-1 rounded-full self-start">
                Areas We Serve
              </span>
              <h2 className="text-3xl font-black text-hvac-navy tracking-tight leading-tight">
                Our Columbus Service Coverage
              </h2>
            </div>
            
            <p className="text-slate-500 text-sm leading-relaxed">
              Fire & Ice Heating and Air Conditioning provides prompt residential heating and cooling services throughout Franklin County and Delaware County. Select your city to see dedicated local details and specials.
            </p>

            <div className="flex flex-col gap-3.5 bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-hvac-orange" />
                <span className="text-xs font-extrabold text-hvac-navy uppercase tracking-wider">Licensed, Bonded & Insured</span>
              </div>
              <p className="text-xs text-slate-500 leading-normal">
                We pull all required permits and follow strict local building codes for Upper Arlington, Dublin, Powell, and all Columbus suburbs.
              </p>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="text-xs font-bold text-hvac-blue hover:text-hvac-orange transition-colors flex items-center gap-1.5 mt-1"
              >
                <span>Call Dispatch: {BUSINESS_INFO.phone}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Cities Grid Column */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CITIES.map((city) => (
                <Link
                  key={city.id}
                  href={`/service-areas/${city.id}`}
                  className="bg-white hover:bg-hvac-navy border border-slate-200/60 hover:border-transparent rounded-xl p-4 flex items-center justify-between shadow-sm hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-hvac-blue/10 text-hvac-blue group-hover:bg-hvac-blue group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-extrabold text-hvac-navy group-hover:text-white transition-colors">
                        {city.name}, OH
                      </span>
                      <span className="text-[10px] text-slate-400 group-hover:text-slate-300 transition-colors font-semibold mt-0.5">
                        Zip Area: {city.zip}
                      </span>
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-hvac-blue group-hover:translate-x-1 transition-all" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
