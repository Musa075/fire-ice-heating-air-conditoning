"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Landmark,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  DollarSign,
  Calculator,
  Percent,
  Clock,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Loader2,
  Phone,
  Calendar,
  AlertCircle
} from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "@/lib/constants";
import Link from "next/link";

// Pre-defined projects for calculator quick-select
const CALCULATOR_PRESETS = [
  { label: "Furnace Replacement", value: 4500 },
  { label: "AC Replacement", value: 5500 },
  { label: "Full HVAC System", value: 9500 },
  { label: "Premium Heat Pump", value: 12500 }
];

const FINANCING_PLANS = [
  {
    id: "promo",
    name: "0% APR Promo Plan",
    tagline: "Most Popular Plan",
    apr: 0,
    months: 60,
    highlight: "0% APR for 60 Months",
    description: "Equal monthly payments with zero interest. Best for maximizing savings on premium high-efficiency systems.",
    features: [
      "No interest charges",
      "Fixed monthly payments",
      "Qualifies for federal tax credits",
      "Requires credit approval"
    ],
    recommended: true
  },
  {
    id: "low-payment",
    name: "Low Payment Comfort Plan",
    tagline: "Lowest Monthly Outlay",
    apr: 6.99,
    months: 120,
    highlight: "6.99% APR for 120 Months",
    description: "Extended term to minimize your monthly financial impact. Perfect for unexpected system replacements.",
    features: [
      "Lowest monthly payment option",
      "Pay off early with zero penalty",
      "Budget-friendly fixed rate",
      "Fast, flexible setup"
    ],
    recommended: false
  },
  {
    id: "balanced",
    name: "Standard Balanced Plan",
    tagline: "Short Term Saving",
    apr: 4.99,
    months: 36,
    highlight: "4.99% APR for 36 Months",
    description: "Balanced monthly payments with low interest rate. Designed to help you pay off the system quickly.",
    features: [
      "Low total interest cost",
      "Quick 3-year payoff schedule",
      "Fixed rate & predictable terms",
      "No down payment required"
    ],
    recommended: false
  }
];

const FAQS_FINANCING = [
  {
    question: "Does checking my pre-qualification affect my credit score?",
    answer: "No. Our initial pre-qualification application uses a 'soft pull' of your credit bureau file. This process lets us check your eligibility and show you estimated terms without affecting your credit score."
  },
  {
    question: "What is the difference between the 0% APR promo and other plans?",
    answer: "Under the 0% APR promo plan, as long as you make your minimum monthly payments on time, you will pay zero interest over the 60-month term. For standard plans, a fixed interest rate (e.g., 4.99% or 6.99%) is calculated and included in your monthly payments from the start of the loan."
  },
  {
    question: "Can I pay off my financing early?",
    answer: "Absolutely. All of our lending partners offer loans with zero prepayment penalties. You can pay off your remaining balance or make extra payments at any time without incurring extra charges."
  },
  {
    question: "What items can be financed through Fire & Ice?",
    answer: "You can finance any service or system upgrade over $500. This includes brand new air conditioning units, gas or electric furnaces, heat pumps, whole-home air purifiers, duct installations, and major repair work."
  },
  {
    question: "How long does the pre-qualification approval last?",
    answer: "Once pre-qualified, your approval and rates are typically locked in and valid for 60 days. This gives you plenty of time to schedule your in-home estimate, select your equipment, and complete the installation."
  }
];

export default function FinancingClientPage() {
  // Calculator States
  const [projectCost, setProjectCost] = useState(9500);
  const [selectedPlanId, setSelectedPlanId] = useState("promo");
  
  // Pre-qualification Form States
  const [formStep, setFormStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    income: "",
    creditScore: "good", // excellent, good, fair, rebuild
    estimatedCost: "9500"
  });
  const [preQualResult, setPreQualResult] = useState<any>(null);

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Calculate math helper
  const calculatePayment = (principal: number, apr: number, months: number) => {
    if (apr === 0) {
      return principal / months;
    }
    const monthlyRate = (apr / 100) / 12;
    const payment = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    return payment;
  };

  const activePlan = FINANCING_PLANS.find(p => p.id === selectedPlanId) || FINANCING_PLANS[0];
  const monthlyPayment = calculatePayment(projectCost, activePlan.apr, activePlan.months);
  const totalRepayment = activePlan.apr === 0 ? projectCost : monthlyPayment * activePlan.months;
  const totalInterest = totalRepayment - projectCost;

  const handlePresetClick = (val: number) => {
    setProjectCost(val);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formStep < 2) {
      setFormStep(2);
      return;
    }

    setIsSubmitting(true);
    setFormError("");

    // Simulate API credit soft-pull call
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      
      // Determine simulation result based on credit score
      let approvedAmount = 15000;
      let recommendedPlan = "promo";
      
      if (formData.creditScore === "excellent") {
        approvedAmount = 25000;
        recommendedPlan = "0% APR 60-Month Promotional";
      } else if (formData.creditScore === "good") {
        approvedAmount = 18000;
        recommendedPlan = "0% APR 60-Month Promotional";
      } else if (formData.creditScore === "fair") {
        approvedAmount = 12000;
        recommendedPlan = "4.99% APR 36-Month Balanced";
      } else {
        approvedAmount = 7500;
        recommendedPlan = "Second-Look Credit Building Plan";
      }

      setPreQualResult({
        approvedAmount,
        plan: recommendedPlan,
        scoreGroup: formData.creditScore
      });
    }, 2500);
  };

  const resetForm = () => {
    setFormStep(1);
    setFormSubmitted(false);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      income: "",
      creditScore: "good",
      estimatedCost: "9500"
    });
    setPreQualResult(null);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-hvac-navy via-slate-900 to-hvac-navy text-white py-20 md:py-28 overflow-hidden">
        {/* Glow overlay */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-hvac-blue/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-hvac-orange/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Col */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 bg-hvac-orange/20 border border-hvac-orange/30 px-4 py-1.5 rounded-full self-start text-hvac-orange text-xs font-black uppercase tracking-wider">
                <Landmark className="w-3.5 h-3.5" />
                <span>Flexible Payment Choices</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-100">
                Premium Comfort Now. <span className="text-hvac-blue block sm:inline">Pay Over Time.</span>
              </h1>
              <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-xl">
                Upgrade to a high-efficiency heating and cooling system with rates as low as <span className="text-white font-extrabold">0% APR for up to 60 months</span>. Apply in seconds with zero impact on your credit score.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-2">
                <a
                  href="#prequalify-form"
                  className="bg-hvac-orange hover:bg-hvac-orange/95 text-white font-extrabold text-center py-4 px-8 rounded-xl transition-all shadow-[0_4px_20px_rgba(249,115,22,0.4)] hover:-translate-y-0.5 active:translate-y-0"
                >
                  Check Pre-Qualification
                </a>
                <a
                  href="#calculator"
                  className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-extrabold text-center py-4 px-8 rounded-xl transition-all hover:-translate-y-0.5"
                >
                  Calculate Payments
                </a>
              </div>

              {/* Quick Info badglets */}
              <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8 mt-4 max-w-lg">
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-white">0% APR</span>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-0.5">Promo Options</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-white">&lt; 60 Sec</span>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-0.5">Decision Time</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-white">Soft Pull</span>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-0.5">No Credit Hit</span>
                </div>
              </div>
            </div>

            {/* Right Col - Visual Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative z-10 bg-white/5 border border-white/10 backdrop-blur-md p-2 rounded-3xl shadow-2xl overflow-hidden aspect-[4/3] sm:aspect-video lg:aspect-square flex items-center justify-center">
                <img
                  src="/images/financing_home.png"
                  alt="Happy family in comfortable home environment"
                  className="w-full h-full object-cover rounded-2xl opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between bg-hvac-navy/85 backdrop-blur-md p-4 rounded-xl border border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-hvac-blue/20 flex items-center justify-center text-hvac-blue">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Lending Partners</h4>
                      <p className="text-sm font-black text-slate-200">Wells Fargo & GreenSky</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-hvac-orange font-bold uppercase block">Starting At</span>
                    <span className="text-lg font-black text-white">$75/mo</span>
                  </div>
                </div>
              </div>
              {/* Decorative rings */}
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-hvac-orange/20 rounded-full blur-xl z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white py-8 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap justify-around gap-6 items-center">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-hvac-blue shrink-0" />
            <div>
              <h4 className="font-extrabold text-sm text-hvac-navy">Secure Application</h4>
              <p className="text-xs text-slate-500 font-medium">SSL 256-bit encrypted system</p>
            </div>
          </div>
          <div className="h-8 w-px bg-slate-200 hidden md:block"></div>
          <div className="flex items-center gap-3">
            <Percent className="w-8 h-8 text-hvac-orange shrink-0" />
            <div>
              <h4 className="font-extrabold text-sm text-hvac-navy">Promotional APRs</h4>
              <p className="text-xs text-slate-500 font-medium">0% interest plans available</p>
            </div>
          </div>
          <div className="h-8 w-px bg-slate-200 hidden md:block"></div>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-green-600 shrink-0" />
            <div>
              <h4 className="font-extrabold text-sm text-hvac-navy">Flexible Approval</h4>
              <p className="text-xs text-slate-500 font-medium">Programs for diverse credit scores</p>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section id="calculator" className="py-20 md:py-28 max-w-6xl mx-auto px-4 scroll-mt-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-black text-hvac-blue uppercase tracking-widest bg-hvac-blue/10 border border-hvac-blue/20 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Payment Estimator
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-hvac-navy tracking-tight">
            HVAC Loan Payment Calculator
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed mt-3">
            Select an HVAC service or adjust the slider to match your estimated project cost, then toggle between different plans to estimate your monthly budget.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left panel - controls */}
          <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-xl flex flex-col gap-8 justify-between">
            <div>
              <h3 className="text-lg font-black text-hvac-navy mb-4 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-hvac-orange" />
                <span>Estimate Your System Cost</span>
              </h3>
              
              {/* Presets */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {CALCULATOR_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handlePresetClick(preset.value)}
                    className={`text-xs py-3 px-4 rounded-xl border text-center font-bold transition-all ${
                      projectCost === preset.value
                        ? "bg-hvac-navy text-white border-hvac-navy shadow-md"
                        : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                    }`}
                  >
                    <span className="block text-[10px] text-slate-400 font-semibold mb-0.5">{preset.label}</span>
                    <span className="text-sm font-black">${preset.value.toLocaleString()}</span>
                  </button>
                ))}
              </div>

              {/* Slider */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <label htmlFor="cost-slider" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Project Cost</label>
                  <span className="text-2xl font-black text-hvac-navy">${projectCost.toLocaleString()}</span>
                </div>
                <input
                  id="cost-slider"
                  type="range"
                  min="1000"
                  max="20000"
                  step="250"
                  value={projectCost}
                  onChange={(e) => setProjectCost(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-hvac-orange"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                  <span>$1,000</span>
                  <span>$5,000</span>
                  <span>$10,000</span>
                  <span>$15,000</span>
                  <span>$20,000+</span>
                </div>
              </div>
            </div>

            {/* Plan selection cards */}
            <div className="mt-8">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Choose Financing Plan</h3>
              <div className="flex flex-col gap-3">
                {FINANCING_PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`cursor-pointer border-2 rounded-2xl p-4 transition-all flex items-center justify-between ${
                      selectedPlanId === plan.id
                        ? "border-hvac-orange bg-hvac-orange/5"
                        : "border-slate-100 hover:border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        selectedPlanId === plan.id
                          ? "border-hvac-orange bg-hvac-orange"
                          : "border-slate-300 bg-white"
                      }`}>
                        {selectedPlanId === plan.id && <span className="w-2 h-2 rounded-full bg-white"></span>}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm text-hvac-navy leading-tight">{plan.name}</h4>
                        <span className="text-xs text-slate-500 font-medium">{plan.highlight}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">APR</span>
                      <span className="text-base font-black text-hvac-navy">{plan.apr}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right panel - results breakdown */}
          <div className="lg:col-span-5 bg-gradient-to-br from-hvac-navy via-slate-900 to-hvac-navy text-white p-6 md:p-8 rounded-3xl border border-white/5 shadow-2xl flex flex-col justify-between relative overflow-hidden">
            {/* Glow effects */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-hvac-blue/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-hvac-orange/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10">
              <span className="text-[10px] font-bold text-hvac-blue uppercase tracking-widest block mb-1">Estimated Budget</span>
              <h3 className="text-lg font-black text-white mb-6">Payment Breakdown</h3>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center shadow-inner mb-6">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Estimated Monthly Payment</span>
                <span className="text-4xl md:text-5xl font-black text-hvac-blue block mt-2">
                  ${monthlyPayment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className="text-[10px] text-slate-300 font-bold uppercase tracking-wider block mt-2">
                  For {activePlan.months} Months @ {activePlan.apr}% APR
                </span>
              </div>

              <div className="flex flex-col gap-4 border-b border-white/15 pb-6">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-slate-400">Financed Amount</span>
                  <span className="text-white">${projectCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-slate-400">Term Length</span>
                  <span className="text-white">{activePlan.months} Months</span>
                </div>
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-slate-400">Total Interest Cost</span>
                  <span className={`text-white ${activePlan.apr === 0 ? "text-green-400" : ""}`}>
                    {activePlan.apr === 0 ? "No Interest ($0)" : `$${totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-6 text-base font-extrabold">
                <span className="text-slate-300">Total Loan Repayment</span>
                <span className="text-hvac-blue text-lg">${totalRepayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            <div className="relative z-10 mt-8">
              {activePlan.apr === 0 && (
                <div className="flex items-start gap-2.5 bg-green-500/10 border border-green-500/20 p-3 rounded-xl mb-4 text-xs font-semibold text-green-300">
                  <Sparkles className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                  <span>Excellent Choice! You save ${((calculatePayment(projectCost, 6.99, activePlan.months) * activePlan.months) - projectCost).toLocaleString(undefined, { maximumFractionDigits: 0 })} in interest compared to standard rates.</span>
                </div>
              )}
              
              <a
                href="#prequalify-form"
                className="w-full bg-hvac-orange hover:bg-hvac-orange/95 text-white font-extrabold text-center py-4 rounded-xl text-sm transition-all shadow-lg shadow-hvac-orange/20 flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                <span>Apply For Pre-Qualification</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Comparison Grid */}
      <section className="bg-slate-100 py-20 md:py-28 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-black text-hvac-orange uppercase tracking-widest bg-hvac-orange/10 border border-hvac-orange/20 px-3.5 py-1.5 rounded-full inline-block mb-3">
              Financing Programs
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-hvac-navy tracking-tight">
              Compare Our HVAC Loan Options
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed mt-3">
              We offer a range of specialized programs through Wells Fargo and GreenSky designed to fit any budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FINANCING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`bg-white rounded-3xl p-6 md:p-8 border shadow-xl flex flex-col justify-between relative overflow-hidden transition-transform duration-300 hover:-translate-y-1 ${
                  plan.recommended
                    ? "border-hvac-orange ring-4 ring-hvac-orange/10"
                    : "border-slate-100"
                }`}
              >
                {plan.recommended && (
                  <div className="absolute top-0 right-0 bg-hvac-orange text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-bl-xl">
                    Recommended
                  </div>
                )}
                
                <div>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">
                    {plan.tagline}
                  </span>
                  <h3 className="text-xl font-black text-hvac-navy mb-4">{plan.name}</h3>
                  
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center mb-6">
                    <span className="text-2xl font-black text-hvac-navy">{plan.highlight}</span>
                  </div>
                  
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed mb-6">
                    {plan.description}
                  </p>

                  <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-3">Key Details</h4>
                  <ul className="flex flex-col gap-2.5 mb-8">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs font-semibold text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#prequalify-form"
                  className={`w-full text-center font-extrabold text-xs py-3.5 px-6 rounded-xl transition-all ${
                    plan.recommended
                      ? "bg-hvac-orange hover:bg-hvac-orange/95 text-white shadow-md"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                  }`}
                >
                  Apply Under This Plan
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us features */}
      <section className="py-20 md:py-28 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="text-xs font-black text-hvac-blue uppercase tracking-widest bg-hvac-blue/10 border border-hvac-blue/20 px-3.5 py-1.5 rounded-full self-start">
              Simple & Transparent
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-hvac-navy tracking-tight leading-tight">
              Why Finance Your HVAC System with Us?
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              Replacing a furnace or A/C is a significant investment. We believe that securing credit should be quick, simple, and honest. Our programs are designed to give you peace of mind at every step.
            </p>
            <div className="border-t border-slate-200 pt-6 mt-2 flex flex-col gap-3">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center gap-3 font-extrabold text-hvac-navy hover:text-hvac-orange transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-hvac-orange/10 text-hvac-orange flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-4 h-4" />
                </div>
                <span>Questions? Call {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-lg flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-hvac-blue/10 text-hvac-blue flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-base text-hvac-navy">Soft-Pull Pre-Qual</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Check if you qualify for HVAC loans instantly without any hard credit inquiries, meaning zero impact on your credit score.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-lg flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-hvac-orange/10 text-hvac-orange flex items-center justify-center">
                <Percent className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-base text-hvac-navy">No Hidden Fees</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Clear terms and conditions. No activation fees, no yearly maintenance charges, and absolutely no prepayment penalties.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-lg flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-base text-hvac-navy">60-Second Approvals</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Our modern digital application system processes requests in less than a minute, so you aren't left waiting for approval.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-lg flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-base text-hvac-navy">Flexible Repayment</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Set up automated ACH payments, manage accounts through user-friendly online web portals, or make one-off credit card payments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Pre-Qualification Form Section */}
      <section id="prequalify-form" className="bg-gradient-to-br from-hvac-navy via-slate-900 to-hvac-navy text-white py-20 md:py-28 relative overflow-hidden scroll-mt-6">
        {/* Glow decoration */}
        <div className="absolute top-1/2 left-10 w-96 h-96 bg-hvac-orange/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-hvac-blue/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-black text-hvac-orange uppercase tracking-widest bg-hvac-orange/20 border border-hvac-orange/30 px-3.5 py-1.5 rounded-full inline-block mb-3">
              Secure Application
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              Pre-Qualify Instantly Online
            </h2>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed mt-3">
              Enter your details below for a secure, instant pre-qualification decision. Remember, this is a soft credit check that does not affect your score.
            </p>
          </div>

          <div className="bg-white text-slate-800 p-6 md:p-10 rounded-3xl shadow-2xl border border-slate-100">
            {/* Step Indicators */}
            {!formSubmitted && (
              <div className="flex items-center justify-center gap-6 mb-8 border-b border-slate-100 pb-6">
                <div className="flex items-center gap-2">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                    formStep >= 1 ? "bg-hvac-navy text-white" : "bg-slate-100 text-slate-400"
                  }`}>1</span>
                  <span className={`text-xs font-bold uppercase tracking-wider ${
                    formStep === 1 ? "text-hvac-navy" : "text-slate-400"
                  }`}>Contact Info</span>
                </div>
                <div className="h-0.5 w-12 bg-slate-200"></div>
                <div className="flex items-center gap-2">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                    formStep >= 2 ? "bg-hvac-navy text-white" : "bg-slate-100 text-slate-400"
                  }`}>2</span>
                  <span className={`text-xs font-bold uppercase tracking-wider ${
                    formStep === 2 ? "text-hvac-navy" : "text-slate-400"
                  }`}>Financials</span>
                </div>
              </div>
            )}

            {/* Form body */}
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form
                  key={`step-${formStep}`}
                  initial={{ opacity: 0, x: formStep === 1 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: formStep === 1 ? 20 : -20 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleFormSubmit}
                  className="flex flex-col gap-5"
                >
                  {formStep === 1 ? (
                    /* Step 1 Content */
                    <div className="flex flex-col gap-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="first-name" className="text-xs font-bold text-slate-500 uppercase tracking-wider">First Name</label>
                          <input
                            id="first-name"
                            type="text"
                            required
                            placeholder="John"
                            value={formData.firstName}
                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                            className="w-full px-4 py-3 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="last-name" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Last Name</label>
                          <input
                            id="last-name"
                            type="text"
                            required
                            placeholder="Doe"
                            value={formData.lastName}
                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                            className="w-full px-4 py-3 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="form-email" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                          <input
                            id="form-email"
                            type="email"
                            required
                            placeholder="john.doe@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="form-phone" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phone Number</label>
                          <input
                            id="form-phone"
                            type="tel"
                            required
                            placeholder="(614) 555-0199"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-3 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-hvac-navy hover:bg-slate-800 text-white font-extrabold py-4 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 mt-4"
                      >
                        <span>Continue to Next Step</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    /* Step 2 Content */
                    <div className="flex flex-col gap-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="form-income" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Estimated Monthly Income ($)</label>
                          <input
                            id="form-income"
                            type="number"
                            required
                            placeholder="e.g. 4500"
                            value={formData.income}
                            onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                            className="w-full px-4 py-3 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="form-credit" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Estimated Credit Score Range</label>
                          <select
                            id="form-credit"
                            required
                            value={formData.creditScore}
                            onChange={(e) => setFormData({ ...formData, creditScore: e.target.value })}
                            className="w-full px-4 py-3 text-sm rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                          >
                            <option value="excellent">Excellent (740+)</option>
                            <option value="good">Good (670-739)</option>
                            <option value="fair">Fair (580-669)</option>
                            <option value="rebuild">Rebuilding (&lt;580)</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="form-est-cost" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Estimated Loan Amount ($)</label>
                        <select
                          id="form-est-cost"
                          required
                          value={formData.estimatedCost}
                          onChange={(e) => setFormData({ ...formData, estimatedCost: e.target.value })}
                          className="w-full px-4 py-3 text-sm rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                        >
                          <option value="2500">Under $3,000 (Repairs/Single Units)</option>
                          <option value="5500">$3,000 - $7,000 (AC/Furnace Install)</option>
                          <option value="9500">$7,000 - $12,000 (Complete HVAC System)</option>
                          <option value="15000">Over $12,000 (Premium System & Heat Pump)</option>
                        </select>
                      </div>

                      <div className="flex items-start gap-2.5 bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs font-semibold text-slate-500">
                        <AlertCircle className="w-4 h-4 text-hvac-blue shrink-0 mt-0.5" />
                        <span>By clicking 'Submit Pre-Qualification', you authorize Fire & Ice to securely transmit your info to lending partners for a soft credit pull. This will not trigger a hard inquiry or lower your score.</span>
                      </div>

                      {formError && (
                        <div className="bg-red-50 text-red-600 border border-red-200 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
                          <AlertCircle className="w-4 h-4" />
                          <span>{formError}</span>
                        </div>
                      )}

                      <div className="flex gap-4 mt-4">
                        <button
                          type="button"
                          onClick={() => setFormStep(1)}
                          disabled={isSubmitting}
                          className="flex-grow bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold py-4 rounded-xl text-sm transition-colors border border-slate-200"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-grow-[2] bg-hvac-orange hover:bg-hvac-orange/95 text-white font-extrabold py-4 rounded-xl text-sm transition-colors shadow-lg shadow-hvac-orange/20 flex items-center justify-center gap-2"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Processing Soft Pull...</span>
                            </>
                          ) : (
                            <>
                              <ShieldCheck className="w-4 h-4" />
                              <span>Submit Pre-Qualification</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </motion.form>
              ) : (
                /* Simulation Result Screen */
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="text-center py-6 flex flex-col items-center gap-5"
                >
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl font-extrabold mb-2">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-hvac-navy">Pre-Qualification Approved!</h3>
                    <p className="text-sm text-slate-500 font-medium mt-1">
                      Congratulations {formData.firstName}! You have been matched with our lending programs.
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-150 p-6 rounded-2xl w-full max-w-md flex flex-col gap-3 my-2 shadow-inner">
                    <div className="flex justify-between items-center text-sm font-semibold border-b border-slate-200 pb-3">
                      <span className="text-slate-400">Approved Loan Limit</span>
                      <span className="text-hvac-navy font-black text-lg">${preQualResult.approvedAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-semibold border-b border-slate-200 pb-3">
                      <span className="text-slate-400">Qualifying Program</span>
                      <span className="text-hvac-navy font-black text-right">{preQualResult.plan}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-semibold">
                      <span className="text-slate-400">Interest Offer</span>
                      <span className="text-green-600 font-black">
                        {preQualResult.scoreGroup === "excellent" || preQualResult.scoreGroup === "good" ? "0% APR Promo Approved" : "Standard Variable"}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 max-w-md leading-relaxed mt-2">
                    An HVAC Comfort Advisor has been assigned to your pre-approval file. The next step is to schedule your free in-home evaluation to size your system and finalize your paperwork.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md mt-4">
                    <Link
                      href="/contact"
                      className="flex-grow bg-hvac-orange hover:bg-hvac-orange/95 text-white font-extrabold text-sm py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book Free In-Home Estimate</span>
                    </Link>
                    <button
                      onClick={resetForm}
                      className="flex-grow bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-extrabold text-sm py-4 rounded-xl transition-colors"
                    >
                      Check Another Limit
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-28 max-w-4xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-black text-hvac-orange uppercase tracking-widest bg-hvac-orange/10 border border-hvac-orange/20 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Got Questions?
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-hvac-navy tracking-tight">
            Financing FAQs
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed mt-3">
            Read details about credit pull procedures, terms, repayment options, and qualifying projects.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {FAQS_FINANCING.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-100 shadow-md overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex justify-between items-center text-left font-extrabold text-sm md:text-base text-hvac-navy hover:text-hvac-orange transition-colors"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-hvac-orange shrink-0 ml-2" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
                  )}
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs md:text-sm text-slate-500 leading-relaxed border-t border-slate-50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
