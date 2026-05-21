import Link from "next/link";
import { Landmark, ArrowRight, CheckCircle2 } from "lucide-react";

export default function FinancingBanner() {
  return (
    <section className="relative overflow-hidden bg-hvac-navy py-16 md:py-24 text-white">
      {/* Background image decoration */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: "url('/images/home_comfort.png')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-hvac-navy via-slate-900 to-transparent"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 z-10 w-full relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Main Title column */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 bg-hvac-blue/20 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-hvac-blue/30 self-start text-hvac-blue text-xs font-bold uppercase tracking-wider">
              <Landmark className="w-3.5 h-3.5" />
              <span>Flexible Financing Plans</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
              Comfort Now, Pay Later. <span className="text-hvac-blue">0% APR for 60 Mos</span>
            </h2>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-xl">
              Don't let budget constraints stand in the way of home safety and comfort. Upgrade to a modern, energy-efficient HVAC system with flexible terms and low monthly payments.
            </p>
          </div>

          {/* Benefits checklist and CTA column */}
          <div className="lg:col-span-5 bg-white/5 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-white/10 flex flex-col gap-6 shadow-2xl">
            <ul className="flex flex-col gap-3.5">
              {[
                "Instant pre-qualification checks without hard inquiry",
                "0% interest promotional financing options",
                "Plans available for all credit types",
                "No down payment or initial collateral needed"
              ].map((benefit, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs md:text-sm font-semibold text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-hvac-orange shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/financing"
                className="flex-grow bg-hvac-orange hover:bg-hvac-orange/95 text-white text-center font-extrabold text-sm py-3.5 px-6 rounded-xl transition-all shadow-[0_4px_14px_rgba(249,115,22,0.3)] hover:-translate-y-0.5"
              >
                Explore Options
              </Link>
              <Link
                href="/contact"
                className="flex-grow bg-white/10 hover:bg-white/15 border border-white/20 text-white text-center font-extrabold text-sm py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-1.5 hover:-translate-y-0.5"
              >
                <span>Get Free Quote</span>
                <ArrowRight className="w-4 h-4 text-hvac-blue" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
