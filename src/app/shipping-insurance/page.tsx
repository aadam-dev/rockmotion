import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Shield, CheckCircle, AlertCircle, FileText, Globe, Phone } from "lucide-react";

const coverageItems = [
  "Total loss of vehicle due to vessel sinking or grounding",
  "Fire, explosion, or lightning damage during transit",
  "Theft of the entire vehicle while in port or aboard vessel",
  "Collision damage caused by the shipping carrier",
  "Water ingress damage caused by unseaworthiness of the vessel",
  "General average contributions and salvage charges",
  "Jettison — cargo lost to protect the vessel in an emergency",
];

const exclusions = [
  "Pre-existing mechanical or cosmetic defects prior to shipment",
  "Normal wear and tear during transit",
  "Theft of contents inside the vehicle (personal items, aftermarket accessories)",
  "Damage caused by improper loading by the Buyer's appointed agent",
  "Losses arising from nuclear risk, war, or acts of terrorism",
  "Delays in transit or consequential financial losses",
  "Damage caused by customs inspection or seizure by a foreign authority",
];

const claimsSteps = [
  {
    step: "01",
    title: "Notify Rockmotion Immediately",
    desc: "Contact us within 24 hours of delivery if damage is suspected. Do not move or repair the vehicle before a survey is conducted.",
  },
  {
    step: "02",
    title: "Document All Damage",
    desc: "Photograph every angle of the vehicle, all damage, and the container or vessel condition at the time of delivery. Date-stamp all images.",
  },
  {
    step: "03",
    title: "Submit a Formal Survey Request",
    desc: "We will arrange for an independent marine surveyor to inspect the vehicle and produce a condition report at the destination port.",
  },
  {
    step: "04",
    title: "Claims Processing",
    desc: "The surveyor's report is submitted to the insurer. Valid claims are typically settled within 30–60 business days of the completed survey.",
  },
];

export default function ShippingInsurancePage() {
  return (
    <main className="min-h-screen bg-[#0A0A0B]">
      <Navbar />

      {/* Header */}
      <section className="pt-36 pb-16 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">Legal</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-3 mb-4 leading-tight">
            Shipping Insurance
          </h1>
          <p className="text-[#64748B] text-sm font-mono">
            Last updated: March 2026 &nbsp;·&nbsp; Rockmotion Auto Group LLC &nbsp;·&nbsp; Atlanta, Georgia
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 space-y-16">

          {/* Intro */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#2563EB]/10 border border-[#2563EB]/20 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#2563EB]" />
              </div>
              <h2 className="text-2xl font-black text-white">Marine Cargo Insurance</h2>
            </div>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Every vehicle exported by Rockmotion Auto Group LLC is covered by comprehensive marine cargo
              insurance for the full declared value of the vehicle — from the moment it leaves the US port
              to delivery at your destination port. This is not an optional add-on; it is included in every
              shipment we facilitate. Global shipping can be unpredictable. We make sure your investment is
              protected for the entire journey.
            </p>
          </div>

          {/* Coverage */}
          <div>
            <h2 className="text-xl font-bold text-white mb-6">What Is Covered</h2>
            <div className="space-y-3">
              {coverageItems.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-[#94A3B8]">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Exclusions */}
          <div>
            <h2 className="text-xl font-bold text-white mb-6">What Is Not Covered</h2>
            <div className="space-y-3">
              {exclusions.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-[#94A3B8]">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Coverage value */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: Globe, label: "Coverage Basis", value: "Port-to-Port", sub: "US departure to destination port" },
              { icon: FileText, label: "Declared Value", value: "100% of Invoice", sub: "Full purchase price insured" },
              { icon: Shield, label: "Policy Type", value: "All-Risk Marine", sub: "Institute Cargo Clauses (A)" },
            ].map((item) => (
              <div key={item.label} className="border border-white/5 bg-white/[0.02] rounded-xl p-5">
                <item.icon className="w-5 h-5 text-[#2563EB] mb-3" />
                <p className="text-xs text-[#64748B] uppercase tracking-widest font-mono mb-1">{item.label}</p>
                <p className="text-lg font-black text-white mb-0.5">{item.value}</p>
                <p className="text-xs text-[#64748B]">{item.sub}</p>
              </div>
            ))}
          </div>

          {/* Claims Process */}
          <div>
            <h2 className="text-xl font-bold text-white mb-8">Claims Process</h2>
            <div className="space-y-6">
              {claimsSteps.map((s) => (
                <div key={s.step} className="flex gap-5">
                  <div className="text-2xl font-black text-[#2563EB]/30 font-mono w-10 flex-shrink-0">{s.step}</div>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1">{s.title}</h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="border border-[#2563EB]/20 bg-[#2563EB]/5 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <Phone className="w-4 h-4 text-[#2563EB]" />
              <h3 className="text-sm font-bold text-white">Report a Claim or Ask Questions</h3>
            </div>
            <p className="text-sm text-[#94A3B8] mb-4">
              For all insurance-related inquiries, damage reports, or claims assistance, contact our logistics
              team directly. We respond to all insurance matters within one business day.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:rockmotionag@gmail.com"
                className="text-xs font-mono text-[#2563EB] hover:text-blue-400 transition-colors"
              >
                rockmotionag@gmail.com
              </a>
              <span className="text-[#64748B]/40 text-xs">|</span>
              <a
                href="tel:+14045968060"
                className="text-xs font-mono text-[#2563EB] hover:text-blue-400 transition-colors"
              >
                +1 (404) 596-8060
              </a>
            </div>
          </div>

          {/* Related */}
          <div className="pt-10 border-t border-white/5">
            <p className="text-xs font-mono text-[#64748B] uppercase tracking-widest mb-4">Related Policies</p>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Terms of Export", href: "/terms-of-export" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Compliance", href: "/compliance" },
                { label: "Cookie Policy", href: "/cookie-policy" },
              ].map((l) => (
                <Link key={l.href} href={l.href}
                  className="text-xs text-[#2563EB] hover:text-blue-400 transition-colors border border-[#2563EB]/20 px-4 py-2 rounded-lg hover:border-[#2563EB]/40">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
