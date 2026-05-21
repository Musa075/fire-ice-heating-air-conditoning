"use client";

import { Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { motion } from "framer-motion";

export default function FloatingCallButton() {
  return (
    <a
      href={`tel:${BUSINESS_INFO.phoneRaw}`}
      className="fixed bottom-20 right-6 lg:bottom-8 lg:right-8 z-40 group flex items-center gap-3"
      aria-label="Call emergency support"
    >
      {/* Tooltip */}
      <span className="hidden md:inline-block bg-hvac-navy text-white text-xs font-bold px-3.5 py-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/10 select-none">
        Need Help? Call (614) 642-2236
      </span>

      {/* Pulsing button */}
      <div className="relative">
        <span className="absolute -inset-1 rounded-full bg-hvac-orange/50 animate-ping opacity-75"></span>
        <span className="absolute -inset-2.5 rounded-full bg-hvac-blue/20 animate-pulse"></span>
        <button className="w-14 h-14 rounded-full bg-hvac-orange text-white flex items-center justify-center shadow-[0_8px_24px_rgba(249,115,22,0.5)] group-hover:bg-hvac-orange/95 group-hover:scale-110 active:scale-95 transition-all duration-300 border-2 border-white relative z-10">
          <Phone className="w-6 h-6 fill-current animate-wiggle" />
        </button>
      </div>
    </a>
  );
}
