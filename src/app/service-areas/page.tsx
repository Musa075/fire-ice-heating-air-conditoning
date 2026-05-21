import React from 'react';
import { BUSINESS_INFO } from "@/lib/constants";
import CTASection from "@/components/sections/CTASection";

export default function ServiceAreasPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-gradient-to-br from-hvac-navy via-slate-900 to-hvac-navy text-white py-16 md:py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight text-slate-100">
            Service Areas
          </h1>
          <p className="text-base md:text-lg text-slate-300 leading-relaxed mt-4 max-w-xl mx-auto">
            Explore all the cities we service in the Columbus metro area.
          </p>
        </div>
      </section>
      
      <section className="py-16 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-extrabold text-hvac-navy mb-4">Under Construction</h2>
        <p className="text-sm text-slate-600">This page is under construction. Please check back soon or call us at {BUSINESS_INFO.phone} for help.</p>
      </section>
      
      <CTASection />
    </div>
  );
}
