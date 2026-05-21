"use client";

import { useState, useEffect } from "react";
import { X, Gift, Phone, Percent } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { motion, AnimatePresence } from "framer-motion";

export default function ExitIntentPopup() {
  const [show, setShow] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    // Check if user already dismissed or submitted
    const isDismissed = sessionStorage.getItem("exit_intent_dismissed");
    if (isDismissed) return;

    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger if cursor goes above the top of the viewport
      if (e.clientY < 20) {
        setShow(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  const handleClose = () => {
    setShow(false);
    sessionStorage.setItem("exit_intent_dismissed", "true");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setSubmitted(true);
    // Simulating database storage
    setTimeout(() => {
      sessionStorage.setItem("exit_intent_dismissed", "true");
    }, 5000);
  };

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          {/* Overlay click to close */}
          <div className="absolute inset-0" onClick={handleClose}></div>

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-lg w-full relative z-10 border border-slate-100"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors bg-slate-100 hover:bg-slate-200 p-1.5 rounded-full"
              aria-label="Close discount popup"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Banner Decor */}
            <div className="bg-gradient-to-r from-hvac-navy via-slate-900 to-hvac-navy text-white px-6 py-8 text-center relative overflow-hidden">
              <div className="absolute -right-6 -bottom-6 opacity-10">
                <Percent className="w-32 h-32" />
              </div>
              <div className="w-12 h-12 bg-hvac-orange rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_4px_12px_rgba(249,115,22,0.4)]">
                <Gift className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-extrabold tracking-tight">Wait! Don't Leave Without Saving</h3>
              <p className="text-slate-300 text-xs mt-2 max-w-sm mx-auto">
                Get an exclusive voucher for your next heating or cooling service.
              </p>
            </div>

            {/* Content Area */}
            <div className="p-6 md:p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="text-center mb-2">
                    <span className="text-3xl font-black text-hvac-orange">$50 OFF</span>
                    <span className="text-slate-800 font-bold block text-sm mt-1">ANY Heating or Cooling Repair Service</span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="popup-name" className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      id="popup-name"
                      type="text"
                      required
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="popup-phone" className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Phone Number
                    </label>
                    <input
                      id="popup-phone"
                      type="tel"
                      required
                      placeholder="(614) 555-0199"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-hvac-orange hover:bg-hvac-orange/95 text-white font-extrabold py-3.5 rounded-lg text-sm transition-colors mt-2 shadow-lg shadow-hvac-orange/20"
                  >
                    Claim My $50 Coupon
                  </button>

                  <p className="text-[10px] text-slate-400 text-center mt-1">
                    By submitting, you agree to receive automated messages. Message & data rates apply. We never share your data.
                  </p>
                </form>
              ) : (
                <div className="text-center py-6 flex flex-col items-center gap-4">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl font-extrabold animate-bounce">
                    ✓
                  </div>
                  <h4 className="text-lg font-bold text-hvac-navy">Voucher Activated!</h4>
                  <p className="text-sm text-slate-600 max-w-xs leading-relaxed">
                    We've registered your voucher. Our dispatcher will apply the $50 discount when you schedule your appointment.
                  </p>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="mt-4 flex items-center gap-2 bg-hvac-navy hover:bg-hvac-navy/95 text-white font-bold py-3 px-6 rounded-lg text-sm"
                  >
                    <Phone className="w-4 h-4 text-hvac-blue" />
                    Call Now to Schedule: {BUSINESS_INFO.phone}
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
