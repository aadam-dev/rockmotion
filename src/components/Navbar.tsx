"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X, ChevronRight, Phone } from "lucide-react";

const navLinks = [
  { label: "Inventory", href: "/inventory" },
  { label: "Global Shipping", href: "/shipping" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass shadow-lg shadow-black/30" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-[#2563EB] rounded flex items-center justify-center velocity-glow">
              <span className="text-white font-black text-sm tracking-tight">RM</span>
            </div>
            <span className="font-bold text-lg tracking-tight text-[#F1F5F9] group-hover:text-white transition-colors">
              ROCKMOTION
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[#CBD5E1] hover:text-white transition-colors tracking-wide uppercase"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+14045968060"
              className="hidden lg:flex items-center gap-1.5 text-sm text-[#64748B] hover:text-[#CBD5E1] transition-colors font-mono"
            >
              <Phone className="w-3.5 h-3.5" /> +1 (404) 596-8060
            </a>
            <Link
              href="/inventory"
              className="flex items-center gap-1.5 bg-[#2563EB] text-white text-sm font-semibold px-5 py-2.5 rounded hover:bg-blue-500 transition-all duration-200 velocity-glow"
            >
              View Collection <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-[#CBD5E1] hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[72px] left-0 right-0 z-40 glass border-t border-white/5"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[#CBD5E1] hover:text-white transition-colors py-2 border-b border-white/5 uppercase tracking-wide"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/inventory"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 bg-[#2563EB] text-white font-semibold px-5 py-3 rounded hover:bg-blue-500 transition-all"
              >
                View Collection <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
