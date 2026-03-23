import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const cookieTypes = [
  {
    type: "Strictly Necessary",
    color: "text-green-400",
    dot: "bg-green-400",
    canOptOut: false,
    description:
      "These cookies are essential for the website to function correctly. They enable core features such as page navigation, security, and access to protected areas of the site. The website cannot function properly without these cookies.",
    examples: ["Session management", "Security tokens", "Load balancing"],
  },
  {
    type: "Functional",
    color: "text-[#2563EB]",
    dot: "bg-[#2563EB]",
    canOptOut: true,
    description:
      "These cookies allow the website to remember choices you have made in the past, such as your preferred language, region, or filter settings in the vehicle inventory. They improve your experience by personalising content.",
    examples: ["Filter preferences", "Language settings", "UI state persistence"],
  },
  {
    type: "Analytics",
    color: "text-amber-400",
    dot: "bg-amber-400",
    canOptOut: true,
    description:
      "Analytics cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This data helps us improve the site's performance, usability, and content relevance.",
    examples: ["Page views and session duration", "Traffic sources", "Most-visited pages", "Device and browser type"],
  },
  {
    type: "Marketing",
    color: "text-violet-400",
    dot: "bg-violet-400",
    canOptOut: true,
    description:
      "We do not currently deploy third-party marketing or advertising cookies on this website. If this changes in the future, this policy will be updated and your consent will be sought before any marketing cookies are placed.",
    examples: ["Not currently in use"],
  },
];

const sections = [
  {
    title: "What Are Cookies?",
    body: `Cookies are small text files placed on your device by a website when you visit it. They are widely used to make websites work efficiently, improve user experience, and provide analytical information to website owners. Cookies are not programs and cannot carry viruses or install malware on your device.`,
  },
  {
    title: "How Long Do Cookies Last?",
    body: `Cookies have varying lifespans. Session cookies are temporary and are deleted when you close your browser. Persistent cookies remain on your device for a set period of time (typically 30 days to 2 years) or until you manually delete them. The specific duration of each cookie we use is documented in the table maintained by our development team and available on request.`,
  },
  {
    title: "Third-Party Cookies",
    body: `Our website may embed content from or link to third-party services such as WhatsApp, Google Maps, or Instagram. These third parties may set their own cookies when you interact with their embedded content. Rockmotion does not control third-party cookies. We recommend reviewing the privacy policies of any third-party services you interact with through our site.`,
  },
  {
    title: "How to Manage Cookies",
    body: `You can control and manage cookies through your browser settings. Most browsers allow you to view, block, or delete cookies at any time. Please note that disabling certain cookies may affect the functionality of our website — in particular, strictly necessary cookies cannot be disabled without impacting site performance. Browser-specific instructions for managing cookies: Chrome: Settings → Privacy & Security → Cookies. Firefox: Settings → Privacy & Security → Cookies and Site Data. Safari: Preferences → Privacy → Manage Website Data. Edge: Settings → Cookies and Site Permissions.`,
  },
  {
    title: "Changes to This Policy",
    body: `We may update this Cookie Policy from time to time as our practices evolve or as required by law. The "Last updated" date at the top of this page reflects when the most recent changes were made. We encourage you to review this policy periodically.`,
  },
  {
    title: "Contact Us",
    body: `If you have any questions about our use of cookies or this Cookie Policy, please contact us at rockmotionag@gmail.com or by phone at +1 (404) 596-8060.`,
  },
];

export default function CookiePolicyPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0B]">
      <Navbar />

      <section className="pt-36 pb-16 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">Legal</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-3 mb-4 leading-tight">
            Cookie Policy
          </h1>
          <p className="text-[#64748B] text-sm font-mono">
            Last updated: March 2026 &nbsp;·&nbsp; Rockmotion Auto Group LLC &nbsp;·&nbsp; Atlanta, Georgia
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 space-y-16">

          <div className="p-6 border border-[#2563EB]/20 bg-[#2563EB]/5 rounded-xl">
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              This Cookie Policy explains how Rockmotion Auto Group LLC uses cookies and similar tracking technologies
              on our website. It describes what cookies are, what types we use, and how you can manage your preferences.
              By continuing to use our website, you consent to our use of cookies as described in this policy.
            </p>
          </div>

          {/* Cookie types */}
          <div>
            <h2 className="text-xl font-bold text-white mb-8">Cookies We Use</h2>
            <div className="space-y-6">
              {cookieTypes.map((c) => (
                <div key={c.type} className="border border-white/5 bg-white/[0.02] rounded-xl p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${c.dot}`} />
                      <h3 className={`text-sm font-bold ${c.color}`}>{c.type}</h3>
                    </div>
                    <span className={`text-xs font-mono px-2 py-1 rounded border ${
                      c.canOptOut
                        ? "text-amber-400 border-amber-400/20 bg-amber-400/5"
                        : "text-green-400 border-green-400/20 bg-green-400/5"
                    }`}>
                      {c.canOptOut ? "Optional" : "Required"}
                    </span>
                  </div>
                  <p className="text-sm text-[#94A3B8] leading-relaxed mb-4">{c.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {c.examples.map((ex) => (
                      <span key={ex} className="text-xs font-mono text-[#64748B] bg-white/5 px-3 py-1 rounded-full border border-white/5">
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Additional sections */}
          <div className="space-y-10">
            {sections.map((s) => (
              <div key={s.title} className="border-b border-white/5 pb-10 last:border-0">
                <h2 className="text-lg font-bold text-white mb-3">{s.title}</h2>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="pt-10 border-t border-white/5">
            <p className="text-xs font-mono text-[#64748B] uppercase tracking-widest mb-4">Related Policies</p>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Terms of Export", href: "/terms-of-export" },
                { label: "Shipping Insurance", href: "/shipping-insurance" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Compliance", href: "/compliance" },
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
