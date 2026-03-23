import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Shield, AlertCircle, FileText, Globe, CheckCircle } from "lucide-react";

const pillars = [
  {
    icon: Globe,
    title: "US Export Regulations (EAR & OFAC)",
    body: `All vehicle exports facilitated by Rockmotion are conducted in full compliance with the US Export Administration Regulations (EAR) administered by the Bureau of Industry and Security (BIS), and the sanctions programs administered by the Office of Foreign Assets Control (OFAC) within the US Department of the Treasury. We screen all transactions, counterparties, and destination countries against applicable sanctions lists prior to completing any sale. Rockmotion does not ship to countries subject to comprehensive US sanctions, including but not limited to: Cuba, Iran, North Korea, Syria, and the Crimea, Donetsk, and Luhansk regions of Ukraine.`,
  },
  {
    icon: FileText,
    title: "Georgia State Dealer License",
    body: `Rockmotion Auto Group LLC holds an active used motor vehicle dealer license issued by the State of Georgia. This license is maintained in good standing and is renewed annually in accordance with Georgia Department of Revenue requirements. Our dealership operates within the legal framework established by the Georgia Motor Vehicle Dealer Act, including all provisions governing vehicle sales, title transfers, and consumer disclosures.`,
  },
  {
    icon: Shield,
    title: "Anti-Money Laundering (AML)",
    body: `We maintain an internal Anti-Money Laundering program consistent with FinCEN guidance for non-bank financial institutions and high-value goods dealers. All transactions exceeding applicable thresholds are subject to enhanced due diligence. We may request proof of identity, source of funds documentation, or other verification materials as required to comply with AML obligations. Any transaction that raises a suspicious activity concern may be reported to the Financial Crimes Enforcement Network (FinCEN) as required by law. Rockmotion does not accept cash payments for vehicle purchases.`,
  },
  {
    icon: AlertCircle,
    title: "Know Your Customer (KYC)",
    body: `Prior to completing any vehicle transaction, Rockmotion conducts KYC verification on all buyers. This process may include verification of government-issued identification, confirmation of business registration for corporate buyers, beneficial ownership disclosure for transactions conducted through legal entities, and verification of the buyer's country of residence and intended destination country. KYC information collected is handled in accordance with our Privacy Policy and retained only for the period required by applicable law.`,
  },
  {
    icon: CheckCircle,
    title: "Vehicle Title Compliance",
    body: `All vehicles sold by Rockmotion are verified to have clear, transferable titles prior to sale. We do not knowingly sell vehicles with salvage titles, rebuilt titles, or title brands indicating structural damage without explicit written disclosure to the buyer. VIN verification is conducted on all vehicles to ensure the title number matches the vehicle identification number and that no active theft records, liens, or encumbrances exist at the time of sale.`,
  },
  {
    icon: Globe,
    title: "Destination Country Import Laws",
    body: `While Rockmotion provides documentation to support the import process, the Buyer is solely responsible for ensuring that the purchased vehicle complies with all import regulations, emissions standards, vehicle age restrictions, safety regulations, and duty requirements of their destination country. Rockmotion recommends that buyers consult with a licensed customs broker in their country prior to completing a purchase. We make no warranty that any vehicle can be legally registered or operated in any particular jurisdiction.`,
  },
];

export default function CompliancePage() {
  return (
    <main className="min-h-screen bg-[#0A0A0B]">
      <Navbar />

      <section className="pt-36 pb-16 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">Legal</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-3 mb-4 leading-tight">
            Compliance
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
              Rockmotion Auto Group LLC is committed to conducting all business activities in full compliance with
              applicable US federal and state laws, international trade regulations, and export control requirements.
              This page outlines the key compliance frameworks that govern our operations and our obligations to
              our clients, regulatory bodies, and the global trade community.
            </p>
          </div>

          {/* Compliance pillars */}
          <div className="space-y-12">
            {pillars.map((p) => (
              <div key={p.title} className="flex gap-5 pb-12 border-b border-white/5 last:border-0 last:pb-0">
                <div className="w-10 h-10 bg-[#2563EB]/10 border border-[#2563EB]/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                  <p.icon className="w-5 h-5 text-[#2563EB]" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white mb-3">{p.title}</h2>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{p.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Restricted countries notice */}
          <div className="border border-amber-500/20 bg-amber-500/5 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-bold text-amber-400">Sanctions Notice</h3>
            </div>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Rockmotion does not accept orders from or ship vehicles to individuals, entities, or destinations
              subject to comprehensive US sanctions programs. Attempted transactions from sanctioned parties will
              be refused and may be reported to applicable regulatory authorities. If you are unsure whether your
              country or transaction is subject to restrictions, please contact us before proceeding.
            </p>
          </div>

          {/* Reporting */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Compliance Concerns</h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed mb-4">
              If you have a compliance concern, wish to report a potential violation, or require documentation
              of our compliance credentials, please contact us directly. We take all compliance matters seriously
              and commit to a response within two business days.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="mailto:rockmotionag@gmail.com"
                className="text-xs font-mono text-[#2563EB] hover:text-blue-400 transition-colors">
                rockmotionag@gmail.com
              </a>
              <span className="text-[#64748B]/40 text-xs">|</span>
              <a href="tel:+14045968060"
                className="text-xs font-mono text-[#2563EB] hover:text-blue-400 transition-colors">
                +1 (404) 596-8060
              </a>
            </div>
          </div>

          <div className="pt-10 border-t border-white/5">
            <p className="text-xs font-mono text-[#64748B] uppercase tracking-widest mb-4">Related Policies</p>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Terms of Export", href: "/terms-of-export" },
                { label: "Shipping Insurance", href: "/shipping-insurance" },
                { label: "Privacy Policy", href: "/privacy-policy" },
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
