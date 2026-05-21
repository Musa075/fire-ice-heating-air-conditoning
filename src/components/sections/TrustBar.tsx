import { Star, Shield, Clock, Landmark, AlertCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function TrustBar() {
  const trustItems = [
    {
      icon: Star,
      title: "4.9-Star Rated",
      desc: `${BUSINESS_INFO.reviewsCount}+ Local Reviews`,
      color: "text-hvac-orange",
      bg: "bg-hvac-orange/10",
    },
    {
      icon: Shield,
      title: "Licensed & Insured",
      desc: "Full Liability Coverage",
      color: "text-hvac-blue",
      bg: "bg-hvac-blue/10",
    },
    {
      icon: Clock,
      title: "Fast Response Times",
      desc: "Same-Day Priority Booking",
      color: "text-green-600",
      bg: "bg-green-600/10",
    },
    {
      icon: Landmark,
      title: "Financing Available",
      desc: "Affordable Monthly Terms",
      color: "text-amber-600",
      bg: "bg-amber-600/10",
    },
    {
      icon: AlertCircle,
      title: "Emergency Service",
      desc: "Available 24 Hours A Day",
      color: "text-red-600",
      bg: "bg-red-600/10",
    },
  ];

  return (
    <div className="bg-hvac-light border-y border-slate-200 py-6 relative z-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 justify-items-center">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="flex items-center gap-3.5 group max-w-xs w-full sm:w-auto"
              >
                <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-extrabold text-hvac-navy leading-tight">{item.title}</span>
                  <span className="text-[11px] text-slate-500 font-bold leading-normal mt-0.5">{item.desc}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
