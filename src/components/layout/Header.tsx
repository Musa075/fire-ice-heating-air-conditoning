"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, ChevronDown, Flame, Snowflake, Clock } from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "@/lib/constants";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on path changes
  useEffect(() => {
    setIsOpen(false);
    setShowServicesDropdown(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Financing", href: "/financing" },
    { name: "About", href: "/about" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Top emergency announcement bar */}
      <div className="bg-hvac-orange text-white text-xs font-semibold py-2 px-4 flex justify-between items-center z-50 relative">
        <div className="flex items-center gap-2 max-w-6xl mx-auto w-full justify-center md:justify-between">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 animate-pulse" />
            <span>24/7 Emergency HVAC Service in Columbus & Surrounding Areas</span>
          </div>
          <span className="hidden md:inline">Call Now for Immediate Dispatch: <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="underline hover:text-hvac-navy transition-colors">{BUSINESS_INFO.phone}</a></span>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-hvac-navy/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3"
            : "bg-hvac-navy py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex relative">
              <Flame className="w-8 h-8 text-hvac-orange absolute -top-1 -left-1 drop-shadow-[0_0_8px_rgba(249,115,22,0.6)] group-hover:scale-110 transition-transform duration-300" />
              <Snowflake className="w-8 h-8 text-hvac-blue relative z-10 translate-x-2 translate-y-1 drop-shadow-[0_0_8px_rgba(56,189,248,0.6)] group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <div className="flex flex-col ml-3">
              <span className="text-white font-extrabold text-xl leading-none tracking-tight">
                FIRE <span className="text-hvac-orange">&</span> ICE
              </span>
              <span className="text-hvac-blue text-[10px] font-bold tracking-widest mt-0.5">
                HEATING & COOLING
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setShowServicesDropdown(true)}
              onMouseLeave={() => setShowServicesDropdown(false)}
            >
              <button
                className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-hvac-blue ${
                  pathname.startsWith("/services") ? "text-hvac-blue" : "text-white"
                }`}
              >
                Services <ChevronDown className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {showServicesDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-slate-100 py-3 grid grid-cols-1 z-50"
                  >
                    <div className="px-4 py-1.5 border-b border-slate-100 mb-1">
                      <Link
                        href="/services"
                        className="text-xs font-bold text-hvac-navy uppercase tracking-wider hover:text-hvac-orange transition-colors"
                      >
                        All HVAC Services
                      </Link>
                    </div>
                    {SERVICES.slice(0, 6).map((service) => (
                      <Link
                        key={service.id}
                        href={service.path}
                        className="px-4 py-2 hover:bg-slate-50 flex flex-col transition-colors group"
                      >
                        <span className="text-sm font-semibold text-hvac-navy group-hover:text-hvac-orange transition-colors">
                          {service.name}
                        </span>
                        <span className="text-xs text-slate-500 line-clamp-1">
                          {service.shortDesc}
                        </span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-hvac-blue ${
                  pathname === link.href ? "text-hvac-blue" : "text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Contact & CTA Buttons */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center gap-2 group hover:text-hvac-blue transition-colors text-white"
            >
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-hvac-blue/20 transition-colors">
                <Phone className="w-4 h-4 text-hvac-blue animate-bounce" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none">
                  Speak To An Expert
                </span>
                <span className="text-sm font-extrabold text-white group-hover:text-hvac-blue transition-colors leading-tight">
                  {BUSINESS_INFO.phone}
                </span>
              </div>
            </a>
            <Link
              href="/contact"
              className="bg-hvac-orange text-white text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-hvac-orange/90 transition-all shadow-[0_4px_14px_rgba(249,115,22,0.4)] hover:shadow-[0_6px_20px_rgba(249,115,22,0.6)] hover:-translate-y-0.5 active:translate-y-0"
            >
              Schedule Service
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white hover:text-hvac-blue transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[88px] bottom-0 bg-hvac-navy z-35 flex flex-col px-6 py-8 overflow-y-auto lg:hidden"
          >
            <div className="flex flex-col gap-6">
              <Link href="/" className="text-lg font-bold text-white border-b border-white/5 pb-2">
                Home
              </Link>

              {/* Services Sub-list */}
              <div className="flex flex-col gap-2">
                <Link href="/services" className="text-lg font-bold text-hvac-blue">
                  Our HVAC Services
                </Link>
                <div className="pl-4 grid grid-cols-1 gap-3 border-l border-white/10 mt-2">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.id}
                      href={service.path}
                      className="text-sm text-slate-300 hover:text-white"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>

              {navLinks.slice(1).map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-lg font-bold text-white border-b border-white/5 pb-2"
                >
                  {link.name}
                </Link>
              ))}

              <div className="flex flex-col gap-4 mt-6">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="flex items-center gap-3 bg-white/5 p-4 rounded-xl justify-center text-white border border-white/10"
                >
                  <Phone className="w-5 h-5 text-hvac-blue" />
                  <span className="font-bold text-base">{BUSINESS_INFO.phone}</span>
                </a>
                <Link
                  href="/contact"
                  className="bg-hvac-orange text-white text-center font-bold py-4 rounded-xl text-base shadow-lg"
                >
                  Schedule Service
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
