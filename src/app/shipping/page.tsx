"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Ship, Clock, Shield, CheckCircle, Globe, MapPin, MessageCircle, Anchor, FileText } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const destinations = [
  { country: "Ghana", port: "Tema Port", transit: "30–40 days", flag: "🇬🇭" },
  { country: "Nigeria", port: "Apapa Port, Lagos", transit: "35–45 days", flag: "🇳🇬" },
  { country: "United Arab Emirates", port: "Port of Jebel Ali", transit: "20–28 days", flag: "🇦🇪" },
  { country: "United Kingdom", port: "Port of Southampton", transit: "12–18 days", flag: "🇬🇧" },
  { country: "Australia", port: "Port of Melbourne", transit: "25–35 days", flag: "🇦🇺" },
  { country: "Saudi Arabia", port: "Port of Jeddah", transit: "18–25 days", flag: "🇸🇦" },
  { country: "Japan", port: "Port of Yokohama", transit: "22–30 days", flag: "🇯🇵" },
  { country: "Germany", port: "Port of Bremerhaven", transit: "14–20 days", flag: "🇩🇪" },
  { country: "Canada", port: "Port of Halifax", transit: "8–14 days", flag: "🇨🇦" },
  { country: "South Africa", port: "Port of Durban", transit: "28–38 days", flag: "🇿🇦" },
  { country: "Singapore", port: "Port of Singapore", transit: "22–30 days", flag: "🇸🇬" },
  { country: "France", port: "Port of Le Havre", transit: "12–18 days", flag: "🇫🇷" },
];

const vehicleTypes = ["Sedan / Coupe", "SUV / Crossover", "Pickup Truck", "Van / Minivan", "Exotic / Supercar", "Motorcycle"];

const shippingMethods = [
  {
    name: "RORO Shipping",
    desc: "Roll-on/Roll-off. The most common and cost-effective method. Your vehicle is driven onto a vessel and secured in the car deck.",
    icon: Ship,
    best: "Standard vehicles & SUVs",
    time: "Industry standard",
  },
  {
    name: "Container Shipping",
    desc: "Your vehicle is loaded inside a 20ft or 40ft steel container. Maximum protection, ideal for high-value and exotic vehicles.",
    icon: Anchor,
    best: "Exotic & luxury vehicles",
    time: "+5 days loading",
  },
];

type Destination = typeof destinations[0];

export default function ShippingPage() {
  const [selectedVehicle, setSelectedVehicle] = useState("");
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleCalculate = () => {
    if (selectedVehicle && selectedDest) {
      setShowResult(true);
    }
  };

  return (
    <main className="min-h-screen bg-[#0A0A0B]">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-16 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1494412651409-8963ce7935a7?w=1920&q=80')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B]/60 to-[#0A0A0B]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">
              Global Logistics
            </span>
            <h1 className="text-5xl md:text-6xl font-black text-white mt-3 mb-4 leading-tight">
              Rockmotion Reliable
              <br />
              <span className="text-gradient-blue">Logistics.</span>
            </h1>
            <p className="text-[#94A3B8] max-w-2xl text-lg leading-relaxed">
              We understand that global shipping can be a black box. That&apos;s why we provide
              real-time updates, secure port handling, and comprehensive insurance on every
              vehicle that leaves US soil. From the East Coast to the World.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Shipping Calculator */}
      <section className="section-padding border-b border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            <div className="text-center mb-10">
              <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">
                Instant Estimate
              </span>
              <h2 className="text-4xl font-black text-white mt-3">Global Shipping Calculator</h2>
            </div>

            <div className="glass-card rounded-2xl p-8 md:p-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="text-xs text-[#64748B] mb-3 block uppercase tracking-widest font-mono">
                    Vehicle Type
                  </label>
                  <select
                    value={selectedVehicle}
                    onChange={(e) => { setSelectedVehicle(e.target.value); setShowResult(false); }}
                    className="w-full bg-[#1A1A1D] border border-white/10 rounded-lg px-4 py-3.5 text-[#CBD5E1] text-sm focus:border-[#2563EB] focus:outline-none transition-colors"
                  >
                    <option value="">Select vehicle type...</option>
                    {vehicleTypes.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-[#64748B] mb-3 block uppercase tracking-widest font-mono">
                    Destination Country
                  </label>
                  <select
                    value={selectedDest?.country || ""}
                    onChange={(e) => {
                      const d = destinations.find((x) => x.country === e.target.value) || null;
                      setSelectedDest(d);
                      setShowResult(false);
                    }}
                    className="w-full bg-[#1A1A1D] border border-white/10 rounded-lg px-4 py-3.5 text-[#CBD5E1] text-sm focus:border-[#2563EB] focus:outline-none transition-colors"
                  >
                    <option value="">Select destination...</option>
                    {destinations.map((d) => (
                      <option key={d.country} value={d.country}>
                        {d.flag} {d.country}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={handleCalculate}
                disabled={!selectedVehicle || !selectedDest}
                className="w-full bg-[#2563EB] text-white font-bold py-4 rounded hover:bg-blue-500 transition-all velocity-glow text-sm uppercase tracking-wide disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Calculate Transit Time
              </button>

              {showResult && selectedDest && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="mt-6 bg-[#2563EB]/10 border border-[#2563EB]/20 rounded-xl p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Globe className="w-4 h-4 text-[#2563EB]" />
                    <span className="text-xs font-mono text-[#2563EB] uppercase tracking-widest">
                      Estimate Ready
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-[#64748B] mb-1">Destination Port</p>
                      <p className="text-sm font-bold text-white">{selectedDest.flag} {selectedDest.port}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#64748B] mb-1">Transit Time</p>
                      <p className="text-2xl font-black text-white font-mono">{selectedDest.transit}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#64748B] mb-1">Vehicle</p>
                      <p className="text-sm font-bold text-white">{selectedVehicle}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-[#2563EB]/20">
                    <p className="text-xs text-[#64748B]">
                      * Transit time is port-to-port. Customs clearance and inland delivery may add additional time.
                      Contact us for a full landed cost estimate.
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Destination Grid */}
      <section className="section-padding border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">
              We Ship To
            </span>
            <h2 className="text-4xl font-black text-white mt-3">40+ Countries Served</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {destinations.map((d, i) => (
              <motion.div
                key={d.country}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card rounded-xl p-5 hover:border-[#2563EB]/30 transition-all duration-300 cursor-pointer"
                onClick={() => { setSelectedDest(d); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              >
                <div className="text-2xl mb-2">{d.flag}</div>
                <p className="text-sm font-bold text-white">{d.country}</p>
                <p className="text-xs text-[#64748B] mt-0.5">{d.port}</p>
                <div className="flex items-center gap-1 mt-2">
                  <Clock className="w-3 h-3 text-[#2563EB]" />
                  <span className="text-xs text-[#2563EB] font-mono">{d.transit}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Shipping Methods */}
      <section className="section-padding border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">
              How We Ship
            </span>
            <h2 className="text-4xl font-black text-white mt-3">Shipping Methods</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {shippingMethods.map((m) => (
              <div key={m.name} className="glass-card rounded-xl p-8">
                <div className="w-12 h-12 bg-[#2563EB]/10 border border-[#2563EB]/20 rounded-xl flex items-center justify-center mb-5">
                  <m.icon className="w-6 h-6 text-[#2563EB]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{m.name}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed mb-4">{m.desc}</p>
                <div className="flex flex-wrap gap-3">
                  <span className="text-xs font-mono bg-[#1A1A1D] text-[#CBD5E1] px-3 py-1.5 rounded-full border border-white/10">
                    Best for: {m.best}
                  </span>
                  <span className="text-xs font-mono bg-[#2563EB]/10 text-[#2563EB] px-3 py-1.5 rounded-full border border-[#2563EB]/20">
                    {m.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="section-padding border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">
                Full Service
              </span>
              <h2 className="text-4xl font-black text-white mt-3 mb-6">
                Everything Included in Every Shipment
              </h2>
              <div className="space-y-4">
                {[
                  { icon: FileText, title: "Export Documentation", desc: "Title, Bill of Sale, Export Certificate. All paperwork handled by our licensed export team." },
                  { icon: Shield, title: "Marine Insurance", desc: "Comprehensive all-risk marine cargo insurance covering the full declared value of your vehicle." },
                  { icon: Globe, title: "Customs Pre-Clearance", desc: "We work with customs agents at destination ports to reduce clearance delays." },
                  { icon: MapPin, title: "Live GPS Tracking", desc: "Track your vehicle from US port to destination port via our client portal." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-10 h-10 bg-[#2563EB]/10 border border-[#2563EB]/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <item.icon className="w-4 h-4 text-[#2563EB]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white mb-0.5">{item.title}</h3>
                      <p className="text-sm text-[#64748B]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-8 text-center">
              <div className="text-5xl font-black text-white font-mono mb-2">98%</div>
              <p className="text-[#64748B] mb-6">On-Time Delivery Rate</p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { val: "500+", label: "Vehicles Shipped" },
                  { val: "40+", label: "Countries" },
                  { val: "$0", label: "Hidden Fees" },
                  { val: "24/7", label: "Support" },
                ].map((s) => (
                  <div key={s.label} className="bg-[#1A1A1D] rounded-lg p-4">
                    <div className="text-2xl font-black text-white font-mono">{s.val}</div>
                    <div className="text-xs text-[#64748B] mt-0.5 uppercase tracking-wide">{s.label}</div>
                  </div>
                ))}
              </div>
              <a
                href="https://wa.me/14045968060"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#2563EB] text-white font-bold py-3 rounded hover:bg-blue-500 transition-all velocity-glow text-sm uppercase tracking-wide"
              >
                <MessageCircle className="w-4 h-4" /> Start Your Shipment
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
