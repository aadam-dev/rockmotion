"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Shield,
  Ship,
  Globe,
  ChevronRight,
  MapPin,
  Clock,
  CheckCircle,
  Zap,
  TrendingUp,
  Award,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { vehicles } from "@/data/vehicles";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

function AnimatedSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function useCountUp(target: number, duration: number, trigger: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    const steps = 60;
    const stepDuration = duration / steps;
    let current = 0;
    const increment = target / steps;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepDuration);
    return () => clearInterval(timer);
  }, [trigger, target, duration]);

  return count;
}

function StatItem({ value, label }: { value: string; label: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  // Parse the numeric portion from value string like "500+", "40+", "98%", "$0"
  const numericMatch = value.match(/\d+/);
  const numericValue = numericMatch ? parseInt(numericMatch[0]) : 0;
  const prefix = value.startsWith("$") ? "$" : "";
  const suffix = value.endsWith("+") ? "+" : value.endsWith("%") ? "%" : "";

  const count = useCountUp(numericValue, 1500, inView);

  return (
    <div ref={ref} className="bg-[#0A0A0B]/80 px-6 py-5 text-center">
      <div className="text-2xl md:text-3xl font-black text-white mb-1 font-mono">
        {prefix}{count}{suffix}
      </div>
      <div className="text-xs text-[#64748B] uppercase tracking-widest">{label}</div>
    </div>
  );
}

const steps = [
  {
    num: "01",
    icon: Search,
    title: "Vehicle Sourcing",
    desc: "We access the full US market — dealers, auctions, and private sellers across all 50 states. Tell us your make, model, trim, and budget. We locate it.",
  },
  {
    num: "02",
    icon: Shield,
    title: "VIN Check & Crash Analysis",
    desc: "A clean title does not guarantee an accident-free vehicle. Our professional crash analysis and full VIN history report give you the complete picture before you commit.",
  },
  {
    num: "03",
    icon: Ship,
    title: "US Port Loading",
    desc: "Your vehicle is securely prepared and loaded at a major US port — East or West Coast — under comprehensive marine cargo insurance. All export documentation is handled by our team.",
  },
  {
    num: "04",
    icon: Globe,
    title: "Delivered to Your Destination",
    desc: "Live tracking from port to port. You handle customs clearance at your end — we provide all required documentation to make that process straightforward.",
  },
];

const stats = [
  { value: "500+", label: "Vehicles Exported" },
  { value: "40+", label: "Countries Served" },
  { value: "98%", label: "On-Time Delivery" },
  { value: "$0", label: "Hidden Fees" },
];

// Hero showcase: Lamborghini, Rolls-Royce, Porsche, Corvette
const heroVehicleIds = [7, 18, 3, 10];
const featuredVehicles = heroVehicleIds
  .map((id) => vehicles.find((v) => v.id === id))
  .filter(Boolean) as typeof vehicles;

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0B]">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&q=80')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B]/80 via-[#0A0A0B]/60 to-[#0A0A0B]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/60 via-transparent to-[#0A0A0B]/40" />
        </div>

        {/* Blue accent glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#2563EB]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="w-8 h-px bg-[#2563EB]" />
              <span className="text-xs font-mono font-medium text-[#2563EB] uppercase tracking-[0.2em]">
                Licensed Dealer & Broker · Atlanta, Georgia
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.9, ease: "easeOut" }}
              className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight mb-6"
            >
              THE SHORTEST
              <br />
              <span className="text-gradient-blue">DISTANCE</span>
              <br />
              TO THE AMERICAN
              <br />
              <span className="text-[#CBD5E1]">ROAD.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="text-lg text-[#94A3B8] max-w-xl leading-relaxed mb-10"
            >
              You can own any vehicle from the US market — without ever setting foot on American soil.
              Rockmotion Auto Group sources, verifies, and ships globally with precision and full transparency.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/inventory"
                className="flex items-center justify-center gap-2 bg-[#2563EB] text-white font-bold px-8 py-4 rounded hover:bg-blue-500 transition-all duration-200 velocity-glow text-sm tracking-wide uppercase"
              >
                Browse Inventory <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="/shipping"
                className="flex items-center justify-center gap-2 chrome-border text-[#CBD5E1] font-semibold px-8 py-4 rounded hover:bg-white/5 transition-all duration-200 text-sm tracking-wide uppercase"
              >
                Shipping Calculator <Globe className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Hero stats with count-up */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-xl overflow-hidden"
          >
            {stats.map((s) => (
              <StatItem key={s.label} value={s.value} label={s.label} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3 STEPS TO GLOBAL DELIVERY */}
      <section className="section-padding border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">
                How It Works
              </span>
              <h2 className="text-4xl md:text-5xl font-black mt-3 text-white">
                Simple. Transparent. Global.
              </h2>
              <p className="mt-4 text-[#64748B] max-w-lg mx-auto">
                No need to be in America. No need to know a dealer. No need to handle shipping yourself.
                We manage the entire process — end to end.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: "01",
                  icon: Search,
                  title: "We Source the Vehicle",
                  desc: "Tell us what you want or browse our curated inventory. We access dealer networks, private listings, and US auctions nationwide to find your exact specification.",
                  color: "from-blue-600/20 to-transparent",
                },
                {
                  step: "02",
                  icon: Shield,
                  title: "VIN Verification & Crash Analysis",
                  desc: "Not every clean title is accident-free. We conduct a full VIN history check and professional crash analysis before any vehicle is approved for export.",
                  color: "from-blue-500/15 to-transparent",
                },
                {
                  step: "03",
                  icon: Ship,
                  title: "Shipped to Your Port",
                  desc: "Once payment is secured, we handle port loading, marine insurance, and export documentation. You receive real-time tracking until the vehicle reaches your destination.",
                  color: "from-blue-400/10 to-transparent",
                },
              ].map((item) => (
                <motion.div
                  key={item.step}
                  variants={fadeUp}
                  className="glass-card rounded-xl p-8 relative overflow-hidden group hover:border-[#2563EB]/30 transition-all duration-300"
                >
                  <div className={`absolute inset-0 bg-gradient-to-b ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-5xl font-black text-white/5 font-mono">{item.step}</span>
                      <div className="w-10 h-10 bg-[#2563EB]/10 border border-[#2563EB]/20 rounded-lg flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-[#2563EB]" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FEATURED INVENTORY — 4 vehicles (2x2 on desktop) */}
      <section className="section-padding border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-12">
              <div>
                <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">
                  Featured Vehicles
                </span>
                <h2 className="text-4xl md:text-5xl font-black mt-3 text-white">
                  The Collection
                </h2>
              </div>
              <Link
                href="/inventory"
                className="hidden md:flex items-center gap-2 text-sm text-[#CBD5E1] hover:text-white transition-colors font-semibold uppercase tracking-wide"
              >
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredVehicles.map((v) => (
                <motion.div
                  key={v.id}
                  variants={fadeUp}
                  className="glass-card rounded-xl overflow-hidden group cursor-pointer hover:border-[#2563EB]/30 transition-all duration-300"
                >
                  <Link href={`/inventory/${v.id}`} className="block">
                    <div className="relative h-52 overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                        style={{ backgroundImage: `url('${v.image}')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-transparent to-transparent" />
                      <div className="absolute top-3 left-3">
                        <span className="text-xs font-mono font-semibold bg-[#2563EB] text-white px-2.5 py-1 rounded uppercase tracking-wide">
                          {v.badge}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span className="text-xs font-mono text-[#64748B] bg-[#0A0A0B]/80 px-2 py-1 rounded">
                          {v.body}
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="text-xs text-[#64748B] font-mono mb-0.5">{v.year}</p>
                          <h3 className="text-lg font-bold text-white">
                            {v.make} {v.model}
                          </h3>
                          <p className="text-xs text-[#64748B] mt-0.5">{v.color}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-black text-white font-mono">${v.price.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-white/5">
                        <div className="flex items-center gap-1.5 text-xs text-[#64748B] font-mono">
                          <TrendingUp className="w-3.5 h-3.5" /> {v.mileage.toLocaleString()} mi
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-green-400">
                          <Globe className="w-3.5 h-3.5" /> Global Shipping Available
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUp} className="text-center mt-8 md:hidden">
              <Link
                href="/inventory"
                className="inline-flex items-center gap-2 text-sm text-[#CBD5E1] hover:text-white transition-colors font-semibold uppercase tracking-wide"
              >
                View All Vehicles <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* PROCESS TIMELINE */}
      <section id="process" className="section-padding border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">
                End-to-End
              </span>
              <h2 className="text-4xl md:text-5xl font-black mt-3 text-white">
                Rockmotion Reliable Process
              </h2>
              <p className="mt-4 text-[#64748B] max-w-lg mx-auto">
                Four proven steps, zero guesswork. Your vehicle&apos;s journey, fully managed.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {steps.map((step) => (
                <motion.div
                  key={step.num}
                  variants={fadeUp}
                  className="glass-card rounded-xl p-8 flex gap-6 group hover:border-[#2563EB]/30 transition-all duration-300"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-[#2563EB]/10 border border-[#2563EB]/20 rounded-xl flex items-center justify-center group-hover:bg-[#2563EB]/20 transition-colors">
                      <step.icon className="w-5 h-5 text-[#2563EB]" />
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[#2563EB] mb-2 uppercase tracking-widest">
                      Step {step.num}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* SHIPPING CALCULATOR PREVIEW */}
      <section className="section-padding border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <motion.div variants={fadeUp}>
                <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">
                  Shipping Calculator
                </span>
                <h2 className="text-4xl md:text-5xl font-black mt-3 text-white leading-tight">
                  Know Your
                  <br />
                  Delivery Timeline
                </h2>
                <p className="mt-4 text-[#64748B] leading-relaxed">
                  Get an instant estimate for port-to-port transit time. We ship to 40+ countries
                  from major US East and West Coast ports.
                </p>
                <div className="mt-8 flex flex-col gap-3">
                  {[
                    "Real-time port availability",
                    "Full insurance on every shipment",
                    "Customs documentation included",
                    "Live tracking dashboard",
                  ].map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-[#2563EB] flex-shrink-0" />
                      <span className="text-sm text-[#CBD5E1]">{f}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href="/shipping"
                  className="mt-8 inline-flex items-center gap-2 bg-[#2563EB] text-white font-bold px-6 py-3 rounded hover:bg-blue-500 transition-all text-sm uppercase tracking-wide velocity-glow"
                >
                  Open Full Calculator <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </AnimatedSection>

            <AnimatedSection>
              <motion.div variants={fadeUp} className="glass-card rounded-2xl p-8">
                <div className="text-sm font-mono text-[#64748B] mb-6 uppercase tracking-widest">
                  Quick Estimate
                </div>
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-xs text-[#64748B] mb-2 block uppercase tracking-wide font-mono">
                      Vehicle Type
                    </label>
                    <select className="w-full bg-[#1A1A1D] border border-white/10 rounded-lg px-4 py-3 text-[#CBD5E1] text-sm focus:border-[#2563EB] focus:outline-none transition-colors">
                      <option>Select vehicle type...</option>
                      <option>Sedan / Coupe</option>
                      <option>SUV / Crossover</option>
                      <option>Pickup Truck</option>
                      <option>Van / Minivan</option>
                      <option>Exotic / Supercar</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-[#64748B] mb-2 block uppercase tracking-wide font-mono">
                      Destination Country
                    </label>
                    <select className="w-full bg-[#1A1A1D] border border-white/10 rounded-lg px-4 py-3 text-[#CBD5E1] text-sm focus:border-[#2563EB] focus:outline-none transition-colors">
                      <option>Select destination...</option>
                      <option>Ghana (Tema Port)</option>
                      <option>Nigeria (Lagos Port)</option>
                      <option>United Arab Emirates</option>
                      <option>United Kingdom</option>
                      <option>Australia</option>
                      <option>Saudi Arabia</option>
                      <option>Japan</option>
                      <option>Germany</option>
                      <option>Canada</option>
                    </select>
                  </div>
                </div>
                <div className="bg-[#2563EB]/10 border border-[#2563EB]/20 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-4 h-4 text-[#2563EB]" />
                    <span className="text-xs text-[#2563EB] uppercase font-mono tracking-widest">
                      Estimated Transit
                    </span>
                  </div>
                  <p className="text-2xl font-black text-white font-mono mb-1">30–45 Days</p>
                  <p className="text-xs text-[#64748B]">
                    Port-to-port. Customs clearance time may vary by country.
                  </p>
                </div>
                <Link
                  href="/shipping"
                  className="mt-4 w-full flex items-center justify-center gap-2 bg-[#2563EB] text-white font-bold py-3 rounded hover:bg-blue-500 transition-all text-sm uppercase tracking-wide velocity-glow"
                >
                  Get Full Quote <MapPin className="w-4 h-4" />
                </Link>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section id="contact" className="section-padding border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">
                Why Rockmotion
              </span>
              <h2 className="text-4xl md:text-5xl font-black mt-3 text-white">
                Driven by Precision
              </h2>
              <p className="mt-4 text-[#64748B] max-w-lg mx-auto">
                Buying a vehicle internationally should never be a leap of faith. Every step of
                our process is documented, verified, and communicated — so you drive with confidence.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: Shield,
                  title: "Professional Crash Analysis",
                  desc: "A \"clean title\" alone is not enough. We perform a full professional crash analysis and VIN history report on every vehicle — identifying structural damage, airbag deployment, and prior repairs that standard listings won't disclose.",
                },
                {
                  icon: Award,
                  title: "Verified & Documented",
                  desc: "Complete ownership records, service history, Carfax report, and HD inspection gallery. You review everything before a single dollar changes hands.",
                },
                {
                  icon: Zap,
                  title: "Licensed Dealer & Broker",
                  desc: "Rockmotion Auto Group LLC is a licensed used car dealer and broker in the State of Georgia. Every transaction is conducted professionally with full documentation and marine cargo insurance.",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="glass-card rounded-xl p-8 text-center group hover:border-[#2563EB]/30 transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-[#2563EB]/10 border border-[#2563EB]/20 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-[#2563EB]/20 transition-colors">
                    <item.icon className="w-6 h-6 text-[#2563EB]" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="section-padding border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="glass-card rounded-2xl p-12 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB]/10 via-transparent to-transparent" />
              <div className="relative z-10">
                <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">
                  Ready to Start?
                </span>
                <h2 className="text-3xl md:text-5xl font-black text-white mt-3 mb-4">
                  Move Smart.
                  <br />
                  <span className="text-gradient-blue">Start Here.</span>
                </h2>
                <p className="text-[#64748B] max-w-md mx-auto mb-8">
                  Tell us what you&apos;re looking for — make, model, year, budget. We&apos;ll source it,
                  verify it, and deliver it to your port. No guesswork, no surprises.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/inventory"
                    className="flex items-center justify-center gap-2 bg-[#2563EB] text-white font-bold px-8 py-4 rounded hover:bg-blue-500 transition-all velocity-glow text-sm uppercase tracking-wide"
                  >
                    Browse Inventory <ChevronRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="https://wa.me/14045968060"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 chrome-border text-[#CBD5E1] font-semibold px-8 py-4 rounded hover:bg-white/5 transition-all text-sm uppercase tracking-wide"
                  >
                    <MessageCircle className="w-4 h-4 text-green-400" /> WhatsApp Concierge
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  );
}
