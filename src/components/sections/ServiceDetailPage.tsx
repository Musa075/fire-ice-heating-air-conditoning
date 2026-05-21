"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Phone, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Flame, 
  Snowflake, 
  Sparkles, 
  Clock, 
  Wrench,
  Send
} from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "@/lib/constants";
import CTASection from "@/components/sections/CTASection";

interface ServiceType {
  id: string;
  name: string;
  path: string;
  shortDesc: string;
  longDesc: string;
  features: string[];
}

interface ServiceDetailPageProps {
  service: ServiceType;
}

// Maps service ID to its specific hero background image
const BACKGROUND_IMAGES: Record<string, string> = {
  "ac-repair": "/images/service_compressor.png",
  "ac-installation": "/images/ac_installation_hero.png",
  "furnace-repair": "/images/furnace_maintenance.png",
  "furnace-installation": "/images/furnace_installation_hero.png",
  "heat-pump": "/images/heat_pump_hero.png",
  "indoor-air-quality": "/images/indoor_air.png",
  "maintenance": "/images/furnace_maintenance.png",
  "emergency-repair": "/images/emergency_hvac_hero.png"
};

// Maps service ID to secondary highlight text
const HIGHLIGHT_TEXTS: Record<string, string> = {
  "ac-repair": "Fast response air conditioning repairs. We diagnose and fix any brand quickly.",
  "ac-installation": "Premium, energy-efficient cooling system installation and replacement.",
  "furnace-repair": "Keeping your home warm through freezing Columbus winters.",
  "furnace-installation": "High-efficiency furnace replacements for safe, dependable winter heating.",
  "heat-pump": "All-in-one year-round heating and cooling installation, repair, and tune-ups.",
  "indoor-air-quality": "Humidifiers, air purification, filtration, and duct solutions for healthy breathing.",
  "maintenance": "Seasonal tune-ups to extend system lifespan and prevent costly breakdowns.",
  "emergency-repair": "24/7 rapid response heating and cooling emergency service when you need it most."
};

export default function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    timeframe: "immediate",
    message: ""
  });

  const bgImage = BACKGROUND_IMAGES[service.id] || "/images/hero_hvac_tech.png";
  const subtitle = HIGHLIGHT_TEXTS[service.id] || service.shortDesc;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setFormSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-hvac-navy text-white overflow-hidden py-20 lg:py-28 flex items-center min-h-[50vh]">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{ backgroundImage: `url('${bgImage}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-hvac-navy via-hvac-navy/90 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-hvac-navy via-transparent to-transparent"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 z-10 w-full relative">
          <div className="max-w-3xl flex flex-col gap-6">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 bg-hvac-blue/20 border border-hvac-blue/30 px-3.5 py-1.5 rounded-full self-start text-hvac-blue text-xs font-black uppercase tracking-wider">
              <Wrench className="w-3.5 h-3.5" />
              <span>Premium HVAC Services</span>
            </div>
            
            {/* Service Name */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-100">
              {service.name} <span className="text-hvac-blue">Services</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-xl">
              {subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-2">
              <a
                href="#booking-card"
                className="bg-hvac-orange hover:bg-hvac-orange/95 text-white font-extrabold px-8 py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Service Now</span>
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-extrabold px-8 py-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4 text-hvac-blue" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="py-16 md:py-24 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Details */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-hvac-navy tracking-tight mb-4">
                About Our {service.name} in Columbus
              </h2>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed mb-6">
                {service.longDesc}
              </p>
              <p className="text-sm text-slate-500 leading-relaxed">
                At Fire & Ice Heating and Air Conditioning, we understand that heating and cooling issues can be stressful and disruptive. That's why our NATE-certified, local HVAC technicians are trained to deliver rapid diagnostic solutions, transparent flat-rate pricing, and clean, professional installations.
              </p>
            </div>

            {/* Features Checklist */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-xl">
              <h3 className="text-lg font-black text-hvac-navy mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-hvac-orange" />
                <span>What We Deliver</span>
              </h3>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs md:text-sm font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Why Us / Trust block */}
            <div className="border-l-4 border-hvac-blue pl-4 py-2 my-4 bg-hvac-blue/5 rounded-r-xl">
              <h4 className="text-sm font-bold text-hvac-navy uppercase tracking-wider mb-1">Our 100% Satisfaction Guarantee</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                We back all our {service.name.toLowerCase()} work with a full service guarantee. If you are not completely satisfied with the quality of our service, we'll return and resolve it at no extra cost.
              </p>
            </div>

            {/* Standard FAQs */}
            <div className="mt-6">
              <h3 className="text-lg font-black text-hvac-navy mb-4">Frequently Asked Questions</h3>
              <div className="flex flex-col gap-4">
                {[
                  {
                    q: `How long does a typical ${service.name.toLowerCase()} service take?`,
                    a: "Most repair and tune-up appointments are completed in 1 to 2 hours. Full system replacements and new installations typically take a single day, usually between 4 and 8 hours depending on system complexity."
                  },
                  {
                    q: "Are your technicians licensed and certified?",
                    a: "Yes. All of our technicians are fully licensed, insured, and undergo rigorous training. Most carry NATE (North American Technician Excellence) certifications, the gold standard in HVAC technical skills."
                  }
                ].map((faq, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-md">
                    <h4 className="font-extrabold text-sm text-hvac-navy mb-2">{faq.q}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Booking Sidebar */}
          <div id="booking-card" className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-xl scroll-mt-6">
            {!formSubmitted ? (
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1 text-center border-b border-slate-100 pb-4 mb-2">
                  <span className="text-[10px] font-black text-hvac-orange uppercase tracking-wider">Fast Schedule</span>
                  <h3 className="text-lg font-black text-hvac-navy">Book {service.name}</h3>
                  <p className="text-xs text-slate-500">Submit your details to request an appointment slot.</p>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="book-name" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                  <input
                    id="book-name"
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="book-phone" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Phone Number</label>
                  <input
                    id="book-phone"
                    type="tel"
                    required
                    placeholder="(614) 555-0199"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="book-email" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                  <input
                    id="book-email"
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="book-time" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Urgency</label>
                  <select
                    id="book-time"
                    value={formData.timeframe}
                    onChange={(e) => setFormData({ ...formData, timeframe: e.target.value })}
                    className="w-full px-4 py-3 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                  >
                    <option value="immediate">Emergency (Need immediate dispatch)</option>
                    <option value="today">Today (Within 24 hours)</option>
                    <option value="this-week">This Week (Flexible schedule)</option>
                    <option value="quote">Just need a free estimate</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="book-message" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Issue Description</label>
                  <textarea
                    id="book-message"
                    rows={3}
                    placeholder="Briefly describe what issues you are experiencing..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-hvac-orange hover:bg-hvac-orange/95 text-white font-extrabold py-3.5 rounded-xl text-xs transition-colors shadow-md flex items-center justify-center gap-2 mt-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Booking Request</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-10 flex flex-col items-center gap-4">
                <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-2xl font-extrabold animate-bounce">
                  ✓
                </div>
                <h4 className="text-lg font-bold text-hvac-navy">Request Received!</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  We have received your request for {service.name.toLowerCase()} service. A dispatcher will contact you shortly at <strong>{formData.phone}</strong> to confirm your slot.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="text-xs font-bold text-hvac-blue hover:underline mt-2"
                >
                  Edit Booking
                </button>
              </div>
            )}

            {/* Sidebar Trust Info */}
            <div className="border-t border-slate-100 pt-6 mt-6 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-hvac-blue shrink-0" />
                <span className="text-xs font-bold text-slate-700">10-Year Equipment Warranty</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-hvac-orange shrink-0" />
                <span className="text-xs font-bold text-slate-700">24/7 Emergency Dispatch</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Bottom CTA */}
      <CTASection />
    </div>
  );
}
