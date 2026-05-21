"use client";

import { Phone, Calendar } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import Link from "next/link";

export default function StickyMobileCTA() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-45 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] py-3 px-4 flex gap-3">
      <a
        href={`tel:${BUSINESS_INFO.phoneRaw}`}
        className="flex-1 bg-hvac-navy hover:bg-hvac-navy/95 text-white font-extrabold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
      >
        <Phone className="w-4 h-4 text-hvac-blue fill-current animate-pulse" />
        <span>Call Now</span>
      </a>
      <Link
        href="/contact"
        className="flex-1 bg-hvac-orange hover:bg-hvac-orange/95 text-white font-extrabold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-[0_4px_12px_rgba(249,115,22,0.3)]"
      >
        <Calendar className="w-4 h-4" />
        <span>Book Online</span>
      </Link>
    </div>
  );
}
