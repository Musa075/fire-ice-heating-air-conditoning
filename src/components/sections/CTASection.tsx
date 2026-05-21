"use client";

import { useState } from "react";
import { Phone, Calendar, Mail, MapPin, Send, Star } from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "@/lib/constants";

export default function CTASection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-hvac-navy via-slate-900 to-hvac-navy text-white relative overflow-hidden">
      {/* Accent glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-hvac-orange/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-hvac-blue/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          {/* Left Column: Direct Call & Badges */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-xs font-black text-hvac-orange uppercase tracking-widest bg-hvac-orange/20 border border-hvac-orange/30 px-3.5 py-1.5 rounded-full self-start">
                Get In Touch
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                Need Fast HVAC Service in Columbus?
              </h2>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                Whether you need immediate emergency repair or a free estimate on system installations, our team is standing by. Speak directly with a dispatcher or schedule online.
              </p>
            </div>

            {/* Big Phone Card */}
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="bg-white/5 border border-white/10 hover:bg-white/10 hover:border-hvac-orange/35 p-6 rounded-2xl flex items-center gap-5 transition-all duration-300 group shadow-inner"
            >
              <div className="w-14 h-14 rounded-full bg-hvac-orange flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6 text-white fill-current animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Call Dispatch 24/7</span>
                <span className="text-2xl font-black text-white group-hover:text-hvac-orange transition-colors mt-0.5">
                  {BUSINESS_INFO.phone}
                </span>
              </div>
            </a>

            {/* Trust Badges */}
            <div className="flex items-center gap-6 border-t border-white/15 pt-6">
              <div className="flex flex-col">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current text-hvac-orange" />
                  ))}
                </div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1.5">4.9/5 Rating</span>
              </div>
              <div className="h-8 w-px bg-white/15"></div>
              <div className="flex flex-col">
                <span className="text-sm font-extrabold text-white">NATE-Certified</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Licensed Technicians</span>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Capture Form */}
          <div className="lg:col-span-7 bg-white text-slate-800 p-6 md:p-8 rounded-2xl shadow-2xl border border-slate-100 flex flex-col justify-center">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="text-lg md:text-xl font-black text-hvac-navy mb-2">Request Service Estimate</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="cta-name" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Name</label>
                    <input
                      id="cta-name"
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="cta-phone" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phone</label>
                    <input
                      id="cta-phone"
                      type="tel"
                      required
                      placeholder="(614) 555-0199"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="cta-email" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email</label>
                    <input
                      id="cta-email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="cta-service" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Service Needed</label>
                    <select
                      id="cta-service"
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 text-sm rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                    >
                      <option value="">Select service type...</option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="cta-message" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Message / Details</label>
                  <textarea
                    id="cta-message"
                    rows={3}
                    placeholder="Tell us about your heating or cooling system..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-hvac-orange hover:bg-hvac-orange/95 text-white font-extrabold py-4 rounded-xl text-sm transition-colors shadow-lg shadow-hvac-orange/20 flex items-center justify-center gap-2 mt-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Request</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-12 flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl font-extrabold animate-bounce">
                  ✓
                </div>
                <h4 className="text-xl font-bold text-hvac-navy">Request Received!</h4>
                <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
                  Thank you for contacting Fire & Ice. A Columbus dispatcher will review your request and contact you shortly to schedule an appointment.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold text-hvac-blue hover:underline mt-4"
                >
                  Submit another request
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
