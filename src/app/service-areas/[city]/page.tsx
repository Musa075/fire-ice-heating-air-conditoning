"use client";

import React, { use } from 'react';
import { BUSINESS_INFO } from "@/lib/constants";
import CTASection from "@/components/sections/CTASection";

interface PageProps {
  params: Promise<{ city: string }>;
}

export default function ServiceAreaCityPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const city = resolvedParams.city;
  const cityName = city.charAt(0).toUpperCase() + city.slice(1);

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-gradient-to-br from-hvac-navy via-slate-900 to-hvac-navy text-white py-16 md:py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight capitalize text-slate-100">
            HVAC Services in {cityName}, OH
          </h1>
          <p className="text-base md:text-lg text-slate-300 leading-relaxed mt-4 max-w-xl mx-auto">
            Your trusted heating, cooling, and indoor air quality specialists serving {cityName} and surrounding areas.
          </p>
        </div>
      </section>
      
      <section className="py-16 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-extrabold text-hvac-navy mb-4">Under Construction</h2>
        <p className="text-sm text-slate-600">We are currently setting up detailed pages for our service areas. Please contact us at {BUSINESS_INFO.phone} for immediate assistance.</p>
      </section>
      
      <CTASection />
    </div>
  );
}
