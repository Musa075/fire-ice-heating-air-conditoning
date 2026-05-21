"use client";

import { useState } from "react";
import { REVIEWS } from "@/lib/constants";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function TestimonialCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-3">
          <span className="text-xs font-black text-hvac-blue uppercase tracking-widest bg-hvac-blue/10 px-3 py-1 rounded-full self-center">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-hvac-navy tracking-tight">
            Loved By Our Local Columbus Community
          </h2>
          <p className="text-slate-500 text-sm">
            Read real feedback from homeowners in Dublin, Westerville, Upper Arlington, and beyond.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative bg-hvac-light rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xl overflow-hidden min-h-[300px] flex flex-col justify-between">
          <div className="absolute right-8 top-8 opacity-[0.05] text-hvac-navy">
            <Quote className="w-28 h-28" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-6"
            >
              {/* Star Rating */}
              <div className="flex items-center gap-1">
                {[...Array(REVIEWS[activeIdx].stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current text-hvac-orange" />
                ))}
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-base md:text-lg text-slate-700 italic font-medium leading-relaxed">
                "{REVIEWS[activeIdx].text}"
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-hvac-blue text-white flex items-center justify-center font-bold text-sm">
                  {REVIEWS[activeIdx].name[0]}
                </div>
                <div className="flex flex-col">
                  <cite className="not-italic text-sm font-extrabold text-hvac-navy leading-none">
                    {REVIEWS[activeIdx].name}
                  </cite>
                  <span className="text-[11px] font-semibold text-slate-400 mt-1 uppercase tracking-wider leading-none">
                    {REVIEWS[activeIdx].location} • Verified Buyer
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center mt-8 border-t border-slate-200/60 pt-6">
            {/* Indicators */}
            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    activeIdx === i ? "bg-hvac-orange w-6" : "bg-slate-300 hover:bg-slate-400"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            {/* Nav Arrows */}
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-white hover:bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-hvac-navy shadow-sm transition-all"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-white hover:bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-hvac-navy shadow-sm transition-all"
                aria-label="Next review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
