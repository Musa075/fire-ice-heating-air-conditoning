"use client";

import { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  ShieldCheck, 
  Calendar,
  AlertCircle,
  Map,
  Compass
} from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "@/lib/constants";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    urgency: "standard",
    message: ""
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    setIsSubmitting(true);
    
    // Simulate API Submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "",
        urgency: "standard",
        message: ""
      });
    }, 1500);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-hvac-navy text-white overflow-hidden py-20 lg:py-28 flex items-center min-h-[50vh]">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: "url('/images/contact_dispatch.png')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-hvac-navy via-hvac-navy/90 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-hvac-navy via-transparent to-transparent"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 z-10 w-full relative">
          <div className="max-w-2xl flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-hvac-blue/20 border border-hvac-blue/30 px-3.5 py-1.5 rounded-full self-start text-hvac-blue text-xs font-black uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5" />
              <span>Contact Dispatch</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-100">
              Get Fast HVAC Service <span className="text-hvac-blue">in Columbus</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-xl">
              Need immediate repairs or a free quote on system replacements? Reach out online or speak directly with an on-call dispatcher.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-20 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2 mb-2">
              <span className="text-xs font-black text-hvac-orange uppercase tracking-widest block">Direct Hotlines</span>
              <h2 className="text-2xl md:text-3xl font-black text-hvac-navy tracking-tight">
                Connect With Our Team
              </h2>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                Choose the channel that fits your timeline. For emergencies, please call directly.
              </p>
            </div>

            {/* Phone Card */}
            <a 
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-lg hover:shadow-xl hover:border-hvac-orange/20 transition-all flex items-center gap-5 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-hvac-orange/15 text-hvac-orange flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                <Phone className="w-5 h-5 fill-current animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Call Dispatch 24/7</span>
                <span className="text-lg font-black text-hvac-navy group-hover:text-hvac-orange transition-colors">{BUSINESS_INFO.phone}</span>
              </div>
            </a>

            {/* Email Card */}
            <a 
              href={`mailto:${BUSINESS_INFO.email}`}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-lg hover:shadow-xl hover:border-hvac-blue/20 transition-all flex items-center gap-5 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-hvac-blue/15 text-hvac-blue flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Email Customer Service</span>
                <span className="text-sm font-black text-hvac-navy truncate block group-hover:text-hvac-blue transition-colors">{BUSINESS_INFO.email}</span>
              </div>
            </a>

            {/* Address Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-lg flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Columbus Headquarters</span>
                <span className="text-xs font-semibold text-slate-700 leading-tight block mt-0.5">{BUSINESS_INFO.address}</span>
              </div>
            </div>

            {/* Hours card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-lg flex flex-col gap-4">
              <h3 className="font-extrabold text-sm text-hvac-navy flex items-center gap-2 border-b border-slate-100 pb-3">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>Office Hours</span>
              </h3>
              <div className="flex flex-col gap-2.5 text-xs text-slate-600 font-semibold">
                <div className="flex justify-between">
                  <span>Monday - Sunday</span>
                  <span className="text-hvac-navy">7:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between border-t border-slate-50 pt-2.5 text-rose-600">
                  <span>Emergency Service</span>
                  <span className="font-bold">Available 24 Hours / 7 Days</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-6 md:p-10 rounded-3xl border border-slate-100 shadow-2xl">
            {!formSubmitted ? (
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                <div className="border-b border-slate-100 pb-4 mb-2 flex flex-col gap-1">
                  <h3 className="text-lg font-black text-hvac-navy">Schedule An Appointment</h3>
                  <p className="text-xs text-slate-500">Provide details below and a service coordinator will verify availability.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="cont-name" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                    <input
                      id="cont-name"
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="cont-phone" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Phone Number</label>
                    <input
                      id="cont-phone"
                      type="tel"
                      required
                      placeholder="(614) 555-0199"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="cont-email" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                    <input
                      id="cont-email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="cont-service" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Service Needed</label>
                    <select
                      id="cont-service"
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                    >
                      <option value="">Select Service Type...</option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Preferred Timeframe / Urgency</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: "urgent", label: "Immediate (Breakdown)", desc: "Dispatch technician today" },
                      { id: "standard", label: "Standard (Flexible)", desc: "Within a few days" },
                      { id: "estimate", label: "Estimate (Replacement)", desc: "Free sales quote" }
                    ].map((opt) => (
                      <div
                        key={opt.id}
                        onClick={() => setFormData({ ...formData, urgency: opt.id })}
                        className={`cursor-pointer border-2 rounded-xl p-3 flex flex-col gap-0.5 text-left transition-all ${
                          formData.urgency === opt.id
                            ? "border-hvac-orange bg-hvac-orange/5"
                            : "border-slate-100 hover:border-slate-200"
                        }`}
                      >
                        <span className="text-xs font-black text-hvac-navy leading-none">{opt.label}</span>
                        <span className="text-[9px] text-slate-400 font-semibold">{opt.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="cont-message" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Inquiry Comments</label>
                  <textarea
                    id="cont-message"
                    rows={4}
                    placeholder="Tell us details about the problem or equipment model..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all resize-none"
                  ></textarea>
                </div>

                {formData.urgency === "urgent" && (
                  <div className="bg-red-50 text-red-700 border border-red-200 p-3 rounded-xl text-xs font-semibold flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5 animate-pulse" />
                    <span><strong>Urgent Breakdown Selected:</strong> For immediate emergency responses outside office hours, we highly recommend calling us directly at {BUSINESS_INFO.phone} for immediate dispatcher dispatch.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-hvac-orange hover:bg-hvac-orange/95 text-white font-extrabold py-4 rounded-xl text-xs transition-colors shadow-lg shadow-hvac-orange/20 flex items-center justify-center gap-2 mt-2"
                >
                  {isSubmitting ? (
                    <span>Submitting Request...</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Appointment Request</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="text-center py-12 flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl font-extrabold animate-bounce">
                  ✓
                </div>
                <h4 className="text-xl font-bold text-hvac-navy">Request Received Successfully!</h4>
                <p className="text-xs text-slate-500 max-w-sm leading-relaxed mx-auto">
                  Thank you for scheduling with Fire & Ice. A Columbus coordinator will inspect availability and call or email you to lock in your appointment timeframe.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="text-xs font-bold text-hvac-blue hover:underline mt-4"
                >
                  Schedule Another Appointment
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Map Info Panel */}
          <div className="lg:col-span-4 bg-gradient-to-br from-hvac-navy via-slate-900 to-hvac-navy text-white p-8 flex flex-col justify-between relative min-h-[350px]">
            {/* Grid pattern decorations */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
            <div className="absolute inset-0 bg-gradient-to-tr from-hvac-navy/90 via-transparent to-transparent z-0"></div>

            <div className="relative z-10 flex flex-col gap-5">
              <div className="w-12 h-12 bg-hvac-orange/20 text-hvac-orange rounded-xl flex items-center justify-center border border-hvac-orange/30 shadow-inner">
                <Map className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-black uppercase tracking-wider">Columbus HQ</h3>
                <p className="text-xs text-slate-300 leading-relaxed mt-2">
                  Our headquarters is located at <strong>{BUSINESS_INFO.address}</strong>, near major freeways for rapid dispatch. We service Columbus, Dublin, Westerville, Powell, Hilliard, and surrounding areas.
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-6 pt-6 border-t border-white/10 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Need Directions?</span>
                <span className="text-xs font-semibold text-slate-200">Open on Google Maps for GPS navigation</span>
              </div>
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-hvac-orange hover:bg-hvac-orange/95 text-white font-extrabold text-xs py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md hover:-translate-y-0.5"
              >
                <Compass className="w-4 h-4 text-white" />
                <span>Get Driving Directions</span>
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-8 h-[350px] lg:h-auto min-h-[350px] relative">
            <iframe
              title="Fire & Ice Heating and Air Conditioning Location Map"
              src="https://maps.google.com/maps?q=848%20Freeway%20Dr%20N,%20Columbus,%20OH%2043229&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
