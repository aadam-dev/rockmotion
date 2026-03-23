import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: `By engaging Rockmotion Auto Group LLC ("Rockmotion," "we," "us," or "our") for vehicle sourcing, purchase facilitation, or export services, you ("Buyer") agree to be bound by these Terms of Export. These terms govern all transactions between Rockmotion and its clients and supersede any prior representations, whether written or verbal.`,
  },
  {
    title: "2. Role of Rockmotion",
    body: `Rockmotion operates as a licensed used car dealer and broker in the State of Georgia (License No. on file). We act as a facilitator between the Buyer and US-based vehicle sellers, including dealerships, auctions, and private parties. Rockmotion is not the manufacturer of any vehicle and makes no warranty on behalf of any vehicle manufacturer.`,
  },
  {
    title: "3. Vehicle Condition & As-Is Sales",
    body: `All pre-owned vehicles are sold in "as-is" condition unless a specific written warranty is agreed upon prior to purchase. Rockmotion conducts professional multi-point inspections and VIN history analysis on all vehicles; however, these inspections are provided for informational purposes and do not constitute a guarantee of the vehicle's future performance or mechanical condition. The Buyer acknowledges that used vehicles may have undisclosed defects and accepts this risk.`,
  },
  {
    title: "4. Payment & Transaction Security",
    body: `Full payment or an agreed-upon deposit is required before a vehicle is reserved, purchased at auction, or prepared for export. Accepted payment methods include domestic and international wire transfer (SWIFT), and other methods confirmed in writing by Rockmotion. All payments are denominated in US Dollars (USD). Rockmotion is not responsible for bank fees, currency conversion costs, or wire processing delays incurred by the Buyer's financial institution.`,
  },
  {
    title: "5. Title Transfer",
    body: `Vehicle title will be transferred to the Buyer upon confirmation of full payment clearance. For export transactions, Rockmotion will prepare and deliver all required US export documentation, including the Certificate of Title, Bill of Sale, and Export Certificate. The Buyer is responsible for ensuring the title is legally recognized and accepted in their destination country.`,
  },
  {
    title: "6. Export Documentation",
    body: `Rockmotion will provide the following documentation for all export shipments: original Certificate of Title, Bill of Sale, Export Declaration (EEI via AES), and any additional documentation required by the destination country's customs authority, where applicable. Rockmotion does not guarantee that documentation will satisfy every importing country's specific regulatory requirements. The Buyer is responsible for conducting due diligence regarding import regulations in their jurisdiction.`,
  },
  {
    title: "7. Customs & Import Duties",
    body: `The Buyer is solely responsible for all customs clearance activities, import duties, taxes, port handling fees, and inland transportation costs at the destination country. Rockmotion does not act as a customs broker in any foreign jurisdiction. We will cooperate fully by providing accurate documentation to support the Buyer's customs clearance process.`,
  },
  {
    title: "8. Cancellations & Refunds",
    body: `Deposits paid to secure a vehicle at auction or dealer purchase are non-refundable once the vehicle has been purchased on the Buyer's behalf. For vehicles already in our inventory, cancellations made within 48 hours of deposit payment may be eligible for a partial refund, less any incurred transaction or processing fees. No refunds will be issued once a vehicle has been loaded for shipment.`,
  },
  {
    title: "9. Force Majeure",
    body: `Rockmotion shall not be liable for delays or failure to perform any obligation under these terms where such delay or failure results from events beyond our reasonable control, including but not limited to: port congestion, shipping line schedule changes, acts of government, labor strikes, natural disasters, war, or pandemic-related disruptions.`,
  },
  {
    title: "10. Limitation of Liability",
    body: `In no event shall Rockmotion's total liability to the Buyer exceed the amount paid by the Buyer for the specific vehicle transaction giving rise to the claim. Rockmotion shall not be liable for indirect, incidental, consequential, or punitive damages of any kind. This limitation applies to the fullest extent permitted by applicable law.`,
  },
  {
    title: "11. Governing Law & Disputes",
    body: `These Terms of Export shall be governed by the laws of the State of Georgia, United States, without regard to its conflict of law provisions. Any dispute arising from or relating to these terms shall first be subject to good-faith negotiation. If unresolved, disputes shall be submitted to binding arbitration in Fulton County, Georgia, under the rules of the American Arbitration Association.`,
  },
  {
    title: "12. Amendments",
    body: `Rockmotion reserves the right to update these Terms of Export at any time. The most current version will always be available on this page. Continued engagement with our services after any modification constitutes acceptance of the revised terms.`,
  },
];

export default function TermsOfExportPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0B]">
      <Navbar />

      {/* Header */}
      <section className="pt-36 pb-16 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">Legal</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-3 mb-4 leading-tight">
            Terms of Export
          </h1>
          <p className="text-[#64748B] text-sm font-mono">
            Last updated: March 2026 &nbsp;·&nbsp; Rockmotion Auto Group LLC &nbsp;·&nbsp; Atlanta, Georgia
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-10 p-6 border border-[#2563EB]/20 bg-[#2563EB]/5 rounded-xl">
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              These Terms of Export govern all vehicle transactions facilitated by Rockmotion Auto Group LLC.
              Please read them carefully before engaging our services. By proceeding with any purchase or inquiry,
              you acknowledge that you have read, understood, and agreed to these terms.
            </p>
          </div>

          <div className="space-y-10">
            {sections.map((s) => (
              <div key={s.title} className="border-b border-white/5 pb-10 last:border-0">
                <h2 className="text-lg font-bold text-white mb-3">{s.title}</h2>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>

          {/* Related links */}
          <div className="mt-16 pt-10 border-t border-white/5">
            <p className="text-xs font-mono text-[#64748B] uppercase tracking-widest mb-4">Related Policies</p>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Shipping Insurance", href: "/shipping-insurance" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Compliance", href: "/compliance" },
                { label: "Cookie Policy", href: "/cookie-policy" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-xs text-[#2563EB] hover:text-blue-400 transition-colors border border-[#2563EB]/20 px-4 py-2 rounded-lg hover:border-[#2563EB]/40"
                >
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
