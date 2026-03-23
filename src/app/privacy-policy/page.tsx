import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const sections = [
  {
    title: "1. Who We Are",
    body: `Rockmotion Auto Group LLC is a licensed used car dealer and broker based in Atlanta, Georgia, United States. We provide vehicle sourcing, professional inspection and crash analysis, and global automotive export services. References to "Rockmotion," "we," "us," or "our" in this policy refer to Rockmotion Auto Group LLC. Our primary contact for privacy matters is: rockmotionag@gmail.com.`,
  },
  {
    title: "2. Information We Collect",
    body: `We collect information you provide directly to us, including: full name, email address, phone number (including WhatsApp contact), country of residence, vehicle preferences and inquiry details, and payment transaction records required by law. We may also collect technical data automatically when you visit our website, including IP address, browser type and version, pages visited, time and date of visit, and referring website. We do not collect sensitive personal data such as government ID numbers, financial account details, or biometric information through this website.`,
  },
  {
    title: "3. How We Use Your Information",
    body: `We use the information we collect to: respond to your vehicle inquiries and provide quotations; process and fulfill vehicle purchase and export transactions; send transactional communications related to your order (shipping updates, documentation requests); comply with US export regulations, anti-money laundering (AML) requirements, and other applicable laws; improve our website and services based on aggregate usage patterns; and contact you about vehicles, promotions, or services that may interest you, where you have consented to such communications.`,
  },
  {
    title: "4. Legal Basis for Processing (GDPR)",
    body: `For customers located in the European Economic Area (EEA) or United Kingdom, we process your personal data on the following legal bases: Contract — processing is necessary to fulfill our obligations under a vehicle purchase or export agreement. Legal obligation — processing is required to comply with US export laws, financial regulations, and tax obligations. Legitimate interests — we may process data to improve our services, prevent fraud, and manage our business operations. Consent — where you have explicitly opted in to marketing communications, we process your data on this basis and you may withdraw consent at any time.`,
  },
  {
    title: "5. Data Sharing & Third Parties",
    body: `We do not sell, rent, or trade your personal information. We may share your data with the following categories of third parties where necessary: shipping carriers and freight forwarders (to arrange vehicle transport); US customs authorities and destination country customs agents (as required by export law); payment processors (to facilitate wire transfer and transaction verification); legal and compliance advisors (where required by law or legal proceedings); and technology service providers who assist in operating our website (subject to data processing agreements). All third parties are required to handle your data in accordance with applicable privacy laws.`,
  },
  {
    title: "6. International Data Transfers",
    body: `As a US-based company serving a global clientele, your personal data may be transferred to and processed in the United States. If you are located in the EEA, UK, or other jurisdictions with data transfer restrictions, we ensure appropriate safeguards are in place, including Standard Contractual Clauses approved by the European Commission where applicable.`,
  },
  {
    title: "7. Data Retention",
    body: `We retain your personal data for as long as necessary to fulfill the purposes outlined in this policy, or as required by law. Transaction records and export documentation are retained for a minimum of 7 years in compliance with US financial and export regulations. Inquiry data from non-transacting visitors is retained for up to 2 years. You may request deletion of your data at any time, subject to our legal retention obligations.`,
  },
  {
    title: "8. Your Rights",
    body: `Depending on your jurisdiction, you may have the following rights regarding your personal data: Right of access — to request a copy of the data we hold about you. Right to rectification — to request correction of inaccurate data. Right to erasure — to request deletion of your data where we have no legitimate grounds to retain it. Right to restrict processing — to request that we limit how we use your data. Right to data portability — to receive your data in a machine-readable format. Right to object — to object to processing based on legitimate interests. Right to withdraw consent — where processing is based on consent, you may withdraw it at any time. To exercise any of these rights, contact us at rockmotionag@gmail.com.`,
  },
  {
    title: "9. Cookies",
    body: `Our website uses cookies and similar tracking technologies. Please refer to our Cookie Policy for detailed information about the cookies we use, their purpose, and how you can manage your preferences.`,
  },
  {
    title: "10. Security",
    body: `We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, disclosure, alteration, or destruction. However, no method of internet transmission or electronic storage is 100% secure, and we cannot guarantee absolute security. We encourage you to use secure connections when communicating sensitive information.`,
  },
  {
    title: "11. Children's Privacy",
    body: `Our services are not directed to individuals under the age of 18. We do not knowingly collect personal data from minors. If you believe we have inadvertently collected data from a minor, please contact us immediately and we will take steps to delete such information.`,
  },
  {
    title: "12. Changes to This Policy",
    body: `We may update this Privacy Policy from time to time. When we do, we will revise the "Last updated" date at the top of the page. We encourage you to review this policy periodically. Continued use of our services after changes are posted constitutes your acknowledgment of the revised policy.`,
  },
  {
    title: "13. Contact Us",
    body: `For any questions, concerns, or requests regarding this Privacy Policy or your personal data, please contact: Rockmotion Auto Group LLC, Atlanta, Georgia 30000, United States. Email: rockmotionag@gmail.com | Phone: +1 (404) 596-8060.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0B]">
      <Navbar />

      <section className="pt-36 pb-16 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <span className="text-xs font-mono text-[#2563EB] uppercase tracking-[0.2em]">Legal</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-3 mb-4 leading-tight">
            Privacy Policy
          </h1>
          <p className="text-[#64748B] text-sm font-mono">
            Last updated: March 2026 &nbsp;·&nbsp; Rockmotion Auto Group LLC &nbsp;·&nbsp; Atlanta, Georgia
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-10 p-6 border border-[#2563EB]/20 bg-[#2563EB]/5 rounded-xl">
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Your privacy is important to us. This policy explains what personal information Rockmotion Auto Group LLC
              collects, how we use it, and the choices you have. This policy applies to all services offered through
              our website and direct client communications.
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

          <div className="mt-16 pt-10 border-t border-white/5">
            <p className="text-xs font-mono text-[#64748B] uppercase tracking-widest mb-4">Related Policies</p>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Terms of Export", href: "/terms-of-export" },
                { label: "Shipping Insurance", href: "/shipping-insurance" },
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
