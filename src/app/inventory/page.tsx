"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Globe, TrendingUp, X, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { vehicles } from "@/data/vehicles";

function badgeClass(badge: string): string {
  switch (badge) {
    case "Exotic":
      return "bg-amber-500 text-black";
    case "Electric":
      return "bg-emerald-500 text-white";
    case "Like New":
      return "bg-sky-500 text-white";
    case "New Arrival":
      return "bg-[#2563EB] text-white";
    case "Certified Pre-Owned":
      return "bg-slate-400 text-white";
    case "Performance":
      return "bg-orange-500 text-white";
    case "Premium":
      return "bg-violet-500 text-white";
    default:
      return "bg-[#2563EB] text-white";
  }
}

const makes = [
  "All", "Audi", "BMW", "Cadillac", "Chevrolet", "Dodge", "Ford", "GMC",
  "Jeep", "Lamborghini", "Lexus", "Lincoln", "McLaren", "Mercedes-Benz",
  "Porsche", "Ram", "Range Rover", "Rolls-Royce", "Tesla", "Toyota",
];
const bodyTypes = ["All", "SUV", "Truck", "Sedan", "Coupe"];
const badges = [
  "All", "Certified Pre-Owned", "Exotic", "Electric", "Like New",
  "New Arrival", "Performance", "Premium",
];
const priceRanges = ["All", "Under $50K", "$50K–$100K", "$100K–$200K", "$200K+"];
const yearFilters = ["All", "2022", "2023", "2024"];

export default function InventoryPage() {
  const [search, setSearch] = useState("");
  const [selectedMake, setSelectedMake] = useState("All");
  const [selectedBody, setSelectedBody] = useState("All");
  const [selectedBadge, setSelectedBadge] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const [sortBy, setSortBy] = useState("price-asc");

  const filtered = vehicles
    .filter((v) => {
      const q = search.toLowerCase();
      const matchSearch = !search || `${v.year} ${v.make} ${v.model}`.toLowerCase().includes(q);
      const matchMake = selectedMake === "All" || v.make === selectedMake;
      const matchBody = selectedBody === "All" || v.body === selectedBody;
      const matchBadge = selectedBadge === "All" || v.badge === selectedBadge;
      const matchYear = selectedYear === "All" || v.year.toString() === selectedYear;
      let matchPrice = true;
      if (selectedPrice === "Under $50K") matchPrice = v.price < 50000;
      else if (selectedPrice === "$50K–$100K") matchPrice = v.price >= 50000 && v.price <= 100000;
      else if (selectedPrice === "$100K–$200K") matchPrice = v.price > 100000 && v.price <= 200000;
      else if (selectedPrice === "$200K+") matchPrice = v.price > 200000;
      return matchSearch && matchMake && matchBody && matchBadge && matchYear && matchPrice;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "year-desc") return b.year - a.year;
      if (sortBy === "mileage-asc") return a.mileage - b.mileage;
      return 0;
    });

  const activeFilters: { label: string; clear: () => void }[] = [];
  if (selectedMake !== "All") activeFilters.push({ label: `Make: ${selectedMake}`, clear: () => setSelectedMake("All") });
  if (selectedBody !== "All") activeFilters.push({ label: `Body: ${selectedBody}`, clear: () => setSelectedBody("All") });
  if (selectedBadge !== "All") activeFilters.push({ label: `Type: ${selectedBadge}`, clear: () => setSelectedBadge("All") });
  if (selectedPrice !== "All") activeFilters.push({ label: `Price: ${selectedPrice}`, clear: () => setSelectedPrice("All") });
  if (selectedYear !== "All") activeFilters.push({ label: `Year: ${selectedYear}`, clear: () => setSelectedYear("All") });

  const clearAll = () => {
    setSearch("");
    setSelectedMake("All");
    setSelectedBody("All");
    setSelectedBadge("All");
    setSelectedPrice("All");
    setSelectedYear("All");
  };

  return (
    <main className="min-h-screen bg-[#0A0A0B]">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-12 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">
              Digital Showroom
            </span>
            <h1 className="text-5xl md:text-6xl font-black text-white mt-3 mb-4">
              The Collection
            </h1>
            <p className="text-[#64748B] max-w-xl">
              Premium US-spec vehicles, inspected and ready for global export. Every car is
              verified, documented, and shipping-ready.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 border-b border-white/5 sticky top-[72px] z-30 bg-[#0A0A0B]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input
                type="text"
                placeholder="Search make, model, year..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#1A1A1D] border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-sm text-[#CBD5E1] placeholder-[#64748B] focus:border-[#2563EB] focus:outline-none transition-colors"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filter dropdowns */}
            <div className="flex gap-3 flex-wrap">
              {[
                { label: "Make", value: selectedMake, options: makes, setter: setSelectedMake },
                { label: "Body", value: selectedBody, options: bodyTypes, setter: setSelectedBody },
                { label: "Type", value: selectedBadge, options: badges, setter: setSelectedBadge },
                { label: "Price", value: selectedPrice, options: priceRanges, setter: setSelectedPrice },
                { label: "Year", value: selectedYear, options: yearFilters, setter: setSelectedYear },
              ].map((f) => (
                <select
                  key={f.label}
                  value={f.value}
                  onChange={(e) => f.setter(e.target.value)}
                  className="bg-[#1A1A1D] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-[#CBD5E1] focus:border-[#2563EB] focus:outline-none transition-colors"
                >
                  {f.options.map((o) => (
                    <option key={o} value={o}>
                      {f.label}: {o}
                    </option>
                  ))}
                </select>
              ))}

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#1A1A1D] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-[#CBD5E1] focus:border-[#2563EB] focus:outline-none transition-colors"
              >
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="year-desc">Year: Newest First</option>
                <option value="mileage-asc">Mileage: Lowest First</option>
              </select>
            </div>
          </div>

          {/* Active filter chips */}
          {activeFilters.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {activeFilters.map((f) => (
                <span
                  key={f.label}
                  className="inline-flex items-center gap-1.5 text-xs bg-[#2563EB]/15 border border-[#2563EB]/30 text-[#CBD5E1] px-2.5 py-1 rounded-full font-mono"
                >
                  {f.label}
                  <button onClick={f.clear} className="hover:text-white transition-colors ml-0.5">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              <button
                onClick={clearAll}
                className="text-xs text-[#64748B] hover:text-[#CBD5E1] transition-colors underline ml-1"
              >
                Clear all
              </button>
            </div>
          )}

          <div className="mt-3 text-xs font-mono text-[#64748B]">
            Showing {filtered.length} of {vehicles.length} vehicles
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-6">
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-[#64748B] text-lg">No vehicles match your filters.</p>
              <button
                onClick={clearAll}
                className="mt-4 text-sm text-[#2563EB] hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((v, i) => (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                >
                  <Link
                    href={`/inventory/${v.id}`}
                    className="block glass-card rounded-xl overflow-hidden group cursor-pointer hover:border-[#2563EB]/40 hover:shadow-[0_0_30px_rgba(37,99,235,0.15)] transition-all duration-300"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                        style={{ backgroundImage: `url('${v.image}')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-transparent to-transparent" />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="text-white font-semibold text-sm tracking-wide uppercase">
                          View Details →
                        </span>
                      </div>
                      <div className="absolute top-3 left-3">
                        <span className={`text-xs font-mono font-semibold px-2.5 py-1 rounded uppercase tracking-wide ${badgeClass(v.badge)}`}>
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
                          <p className="text-xs text-[#64748B] font-mono mb-0.5">{v.year} • {v.color}</p>
                          <h3 className="text-lg font-bold text-white">
                            {v.make} {v.model}
                          </h3>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-black text-white font-mono">
                            ${v.price.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-xs font-mono text-[#64748B]/60 mb-3 truncate">
                        VIN: {v.vin}
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-white/5">
                        <div className="flex items-center gap-1.5 text-xs text-[#64748B] font-mono">
                          <TrendingUp className="w-3.5 h-3.5" /> {v.mileage.toLocaleString()} mi
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-green-400">
                          <Globe className="w-3.5 h-3.5" /> Export Ready
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-white/5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            window.open("https://wa.me/14045968060", "_blank", "noopener,noreferrer");
                          }}
                          className="inline-flex items-center gap-1.5 text-xs text-green-400 hover:text-green-300 transition-colors cursor-pointer"
                        >
                          <MessageCircle className="w-3.5 h-3.5" /> Quick Inquire
                        </button>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Sticky floating WhatsApp button (mobile only) */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/14045968060"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white font-semibold px-4 py-3 rounded-full shadow-lg shadow-green-500/30 transition-all duration-200"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm">Chat</span>
        </a>
      </div>

      <Footer />
    </main>
  );
}
