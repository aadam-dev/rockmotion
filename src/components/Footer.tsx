import Link from "next/link";
import { MessageCircle, Phone, Mail, MapPin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0A0A0B]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">

          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-[#2563EB] rounded flex items-center justify-center">
                <span className="text-white font-black text-sm">RM</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-white">ROCKMOTION</span>
            </div>
            <p className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.15em] mb-4">
              Driven by Precision
            </p>
            <p className="text-[#64748B] text-sm leading-relaxed max-w-xs mb-6">
              Rockmotion Auto Group LLC is a licensed used car dealer and broker based in Atlanta, Georgia.
              We specialize in vehicle sourcing, professional crash analysis, and global export — so you can
              acquire any US-market vehicle without ever setting foot on American soil.
            </p>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs text-[#64748B] font-mono">Available across all time zones</span>
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#CBD5E1] mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+14045968060"
                  className="flex items-start gap-3 group"
                >
                  <Phone className="w-4 h-4 text-[#2563EB] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-[#64748B] mb-0.5 uppercase tracking-wide font-mono">Phone / WhatsApp</p>
                    <p className="text-sm text-[#CBD5E1] group-hover:text-white transition-colors">+1 (404) 596-8060</p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:rockmotionag@gmail.com"
                  className="flex items-start gap-3 group"
                >
                  <Mail className="w-4 h-4 text-[#2563EB] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-[#64748B] mb-0.5 uppercase tracking-wide font-mono">Email</p>
                    <p className="text-sm text-[#CBD5E1] group-hover:text-white transition-colors">rockmotionag@gmail.com</p>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#2563EB] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-[#64748B] mb-0.5 uppercase tracking-wide font-mono">Location</p>
                    <p className="text-sm text-[#CBD5E1]">Atlanta, Georgia — Ste 240</p>
                  </div>
                </div>
              </li>
              <li>
                <a
                  href="https://instagram.com/rockmotionag"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <Instagram className="w-4 h-4 text-[#2563EB] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-[#64748B] mb-0.5 uppercase tracking-wide font-mono">Instagram</p>
                    <p className="text-sm text-[#CBD5E1] group-hover:text-white transition-colors">@rockmotionag</p>
                  </div>
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#CBD5E1] mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Inventory", href: "/inventory" },
                { label: "Global Shipping", href: "/shipping" },
                { label: "Our Process", href: "/#process" },
                { label: "Contact Us", href: "/#contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#64748B] hover:text-[#CBD5E1] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#CBD5E1] mb-5">
              Legal
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Terms of Export", href: "/terms-of-export" },
                { label: "Shipping Insurance", href: "/shipping-insurance" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Compliance", href: "/compliance" },
                { label: "Cookie Policy", href: "/cookie-policy" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#64748B] hover:text-[#CBD5E1] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-white/5">
              <p className="text-xs text-[#64748B] leading-relaxed">
                Licensed Used Car Dealer & Broker<br />State of Georgia · Ste 240
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#64748B] font-mono">
            © {new Date().getFullYear()} Rockmotion Auto Group LLC. Licensed Used Car Dealer & Broker · Atlanta, GA. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/14045968060"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-[#64748B] hover:text-green-400 transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Concierge
            </a>
            <span className="text-xs text-[#64748B]/40">|</span>
            <a
              href="https://instagram.com/rockmotionag"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-[#64748B] hover:text-[#CBD5E1] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" /> @rockmotionag
            </a>
            <span className="text-xs text-[#64748B]/40">|</span>
            <span className="text-xs text-[#64748B]">
              Powered by{" "}
              <a
                href="mailto:aadamsays@gmail.com?subject=Inquiry%20via%20Rockmotion%20Website&body=Hi%20Aadam%2C%0A%0AI%27m%20reaching%20out%20via%20the%20Rockmotion%20Auto%20Group%20website.%0A%0A"
                className="text-[#2563EB] hover:text-blue-400 transition-colors"
              >
                Aadam
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
