"use client";

import Link from "next/link";
import { Phone, Calendar, Star, ShieldCheck, Flame, Snowflake } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative bg-hvac-navy text-white overflow-hidden py-20 lg:py-32 flex items-center min-h-[85vh]">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{ backgroundImage: "url('/images/hero_hvac_tech.png')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-hvac-navy via-hvac-navy/95 to-hvac-navy/50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-hvac-navy via-transparent to-transparent"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 z-10 w-full relative">
        <div className="max-w-2xl flex flex-col gap-6">
          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 self-start shadow-inner"
          >
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current text-hvac-orange" />
              ))}
            </div>
            <span className="text-xs font-extrabold tracking-wide uppercase">
              {BUSINESS_INFO.rating} Star Rated Columbus Experts
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-slate-100"
          >
            Columbus Heating & Cooling Experts <span className="text-hvac-blue">You Can Trust</span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-slate-300 leading-relaxed max-w-xl"
          >
            Keep your home comfortable in any Ohio weather. Fire & Ice Heating and Air Conditioning provides premium AC repair, furnace installations, and 24/7 emergency service.
          </motion.p>

          {/* Call to Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-2"
          >
            <Link
              href="/contact"
              className="bg-hvac-orange hover:bg-hvac-orange/95 text-white font-extrabold px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-[0_6px_20px_rgba(249,115,22,0.4)] hover:shadow-[0_8px_25px_rgba(249,115,22,0.6)] hover:-translate-y-0.5"
            >
              <Calendar className="w-5 h-5" />
              <span>Schedule Service</span>
            </Link>
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-extrabold px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 transition-all hover:-translate-y-0.5 backdrop-blur-sm"
            >
              <Phone className="w-5 h-5 text-hvac-blue" />
              <span>Call {BUSINESS_INFO.phone}</span>
            </a>
          </motion.div>

          {/* Service features overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 border-t border-white/10 pt-8 mt-6"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-hvac-orange/20 flex items-center justify-center">
                <Flame className="w-4 h-4 text-hvac-orange" />
              </div>
              <span className="text-xs font-bold text-slate-300">Emergency Repair</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-hvac-blue/20 flex items-center justify-center">
                <Snowflake className="w-4 h-4 text-hvac-blue" />
              </div>
              <span className="text-xs font-bold text-slate-300">Fast Local Dispatch</span>
            </div>
            <div className="flex items-center gap-2.5 col-span-2 md:col-span-1">
              <div className="w-8 h-8 rounded-full bg-green-500/25 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-green-400" />
              </div>
              <span className="text-xs font-bold text-slate-300">Licensed & Insured</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
