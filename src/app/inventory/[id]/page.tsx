"use client";

import { use } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Shield, Globe, Clock, CheckCircle, MessageCircle, ChevronRight } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { vehicles } from "@/data/vehicles";

export default function VehicleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: idStr } = use(params);
  const id = parseInt(idStr);
  const vehicle = vehicles.find((v) => v.id === id) || vehicles[0];

  const { year, make, model, vin } = vehicle;
  const waMessage = encodeURIComponent(
    `Hi Rockmotion, I'm interested in the ${year} ${make} ${model} (VIN: ${vin}). Can you provide more details?`
  );
  const waHref = `https://wa.me/14045968060?text=${waMessage}`;

  const similarVehicles = vehicles
    .filter((v) => v.body === vehicle.body && v.id !== vehicle.id)
    .slice(0, 3);

  const specs = [
    { label: "Engine", value: vehicle.engine },
    { label: "Transmission", value: vehicle.transmission },
    { label: "Drivetrain", value: vehicle.drivetrain },
    { label: "Fuel Type", value: vehicle.fuelType },
    { label: "Horsepower", value: vehicle.horsepower },
    { label: "Torque", value: vehicle.torque },
    { label: "Mileage", value: `${vehicle.mileage.toLocaleString()} miles` },
    { label: "Exterior Color", value: vehicle.color },
    { label: "VIN", value: vehicle.vin },
    { label: "Body Style", value: vehicle.body },
  ];

  return (
    <main className="min-h-screen bg-[#0A0A0B]">
      <Navbar />

      <section className="pt-28 pb-6">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            href="/inventory"
            className="inline-flex items-center gap-2 text-sm text-[#64748B] hover:text-[#CBD5E1] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Inventory
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Images */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <div className="relative rounded-xl overflow-hidden h-80 md:h-96 mb-3">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${vehicle.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/30 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-mono font-semibold bg-[#2563EB] text-white px-3 py-1.5 rounded uppercase tracking-wide">
                    {vehicle.badge}
                  </span>
                </div>
              </div>
              {vehicle.additionalImages.length > 0 && (
                <div className="grid grid-cols-2 gap-3">
                  {vehicle.additionalImages.map((img, i) => (
                    <div key={i} className="relative rounded-lg overflow-hidden h-32">
                      <div
                        className="absolute inset-0 bg-cover bg-center hover:scale-105 transition-transform duration-500"
                        style={{ backgroundImage: `url('${img}')` }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Right: Details */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <div className="text-xs font-mono text-[#2563EB] mb-2 uppercase tracking-[0.2em]">
                {vehicle.year} • {vehicle.body}
              </div>
              <h1 className="text-4xl font-black text-white mb-1">
                {vehicle.make} {vehicle.model}
              </h1>
              <p className="text-[#64748B] text-sm mb-4">{vehicle.color}</p>

              <div className="text-4xl font-black text-white font-mono mb-6">
                ${vehicle.price.toLocaleString()}
                <span className="text-sm font-normal text-[#64748B] ml-2 font-sans">USD</span>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { icon: Shield, label: `${vehicle.accidents} Accidents` },
                  { icon: CheckCircle, label: "Clean Title" },
                  { icon: Globe, label: "Export Ready" },
                ].map((b) => (
                  <div key={b.label} className="glass-card rounded-lg p-3 text-center">
                    <b.icon className="w-4 h-4 text-green-400 mx-auto mb-1" />
                    <p className="text-xs text-[#CBD5E1] font-mono">{b.label}</p>
                  </div>
                ))}
              </div>

              {/* Shipping info */}
              <div className="glass-card rounded-xl p-5 mb-6">
                <div className="text-xs font-mono text-[#2563EB] uppercase tracking-widest mb-3">
                  Export & Shipping
                </div>
                <div className="flex items-start gap-3 mb-3">
                  <Globe className="w-4 h-4 text-[#2563EB] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-[#64748B]">Departure Port</p>
                    <p className="text-sm text-white font-medium">{vehicle.exportPort}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#2563EB] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-[#64748B]">Estimated Transit</p>
                    <p className="text-sm text-white font-medium">{vehicle.estimatedDelivery} to most destinations</p>
                  </div>
                </div>
              </div>

              {/* CTA buttons */}
              <div className="flex flex-col gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#2563EB] text-white font-bold py-4 rounded hover:bg-blue-500 transition-all velocity-glow text-sm uppercase tracking-wide"
                >
                  <MessageCircle className="w-4 h-4" /> Inquire via WhatsApp
                </a>
                <Link
                  href="/shipping"
                  className="flex items-center justify-center gap-2 chrome-border text-[#CBD5E1] font-semibold py-4 rounded hover:bg-white/5 transition-all text-sm uppercase tracking-wide"
                >
                  Calculate Shipping Cost <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Spec Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {/* Tech Specs */}
            <div className="glass-card rounded-xl p-8">
              <div className="text-xs font-mono text-[#2563EB] uppercase tracking-widest mb-6">
                Technical Specifications
              </div>
              <div className="space-y-3">
                {specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0"
                  >
                    <span className="text-xs uppercase tracking-wide text-[#64748B]">{spec.label}</span>
                    <span className="text-sm text-[#CBD5E1] font-mono">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Features + Description */}
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-8">
                <div className="text-xs font-mono text-[#2563EB] uppercase tracking-widest mb-5">
                  Key Features
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {vehicle.features.map((f) => (
                    <div key={f} className="flex items-center gap-2.5">
                      <CheckCircle className="w-4 h-4 text-[#2563EB] flex-shrink-0" />
                      <span className="text-sm text-[#CBD5E1]">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass-card rounded-xl p-8">
                <div className="text-xs font-mono text-[#2563EB] uppercase tracking-widest mb-5">
                  Vehicle Description
                </div>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{vehicle.description}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Similar Vehicles */}
      {similarVehicles.length > 0 && (
        <section className="py-16 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">
                More {vehicle.body}s
              </span>
              <h2 className="text-3xl font-black text-white mt-2 mb-8">
                More From The Collection
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {similarVehicles.map((v) => (
                  <Link
                    key={v.id}
                    href={`/inventory/${v.id}`}
                    className="glass-card rounded-xl overflow-hidden group cursor-pointer hover:border-[#2563EB]/40 hover:shadow-[0_0_30px_rgba(37,99,235,0.15)] transition-all duration-300"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                        style={{ backgroundImage: `url('${v.image}')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-transparent to-transparent" />
                      <div className="absolute top-3 left-3">
                        <span className="text-xs font-mono font-semibold bg-[#2563EB] text-white px-2 py-1 rounded uppercase tracking-wide">
                          {v.badge}
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-[#64748B] font-mono mb-0.5">{v.year}</p>
                      <h3 className="text-base font-bold text-white mb-1">
                        {v.make} {v.model}
                      </h3>
                      <p className="text-lg font-black text-white font-mono">
                        ${v.price.toLocaleString()}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Sticky mobile CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0A0A0B]/95 backdrop-blur-md border-t border-white/10 px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-[#64748B] font-mono">Price</p>
          <p className="text-lg font-black text-white font-mono">${vehicle.price.toLocaleString()}</p>
        </div>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-[#2563EB] text-white font-bold px-5 py-3 rounded hover:bg-blue-500 transition-all velocity-glow text-sm uppercase tracking-wide"
        >
          <MessageCircle className="w-4 h-4" /> Inquire
        </a>
      </div>

      <Footer />
    </main>
  );
}
