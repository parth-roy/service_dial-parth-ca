import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import PropertyTds26qbClient from "@/components/calculator/PropertyTds26qbClient";

export const metadata: Metadata = {
  title: "Form 26QB Property TDS Calculator (1% Sec 194-IA & Multiple Buyers/Sellers)",
  description:
    "Calculate 1% TDS on property purchases ≥₹50 Lakhs, split Form 26QB challans for joint buyers/sellers, check Sec 234E ₹200/day late fees, and avoid NRI Sec 195 mistakes.",
  alternates: {
    canonical: "https://servicedialtm.com/tools/property-tds-26qb-calculator",
  },
};

export default function PropertyTds26qbCalculatorPage() {
  return (
    <div className="bg-[#F8F9FA] text-slate-900 min-h-screen">
      <div className="bg-white border-b border-slate-200/70 pt-8 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Tools", href: "/tools" },
              { label: "Form 26QB Property TDS Calculator", href: "/tools/property-tds-26qb-calculator" },
            ]}
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        <header className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs space-y-3">
          <span className="inline-block px-3 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200 text-xs font-mono font-bold uppercase tracking-wider">
            Property Buyer Tax Tool · Sec 194-IA
          </span>
          <h1 className="font-outfit text-3xl sm:text-5xl font-black text-slate-900">
            Form 26QB Property Purchase TDS &amp; Penalty Calculator
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            Verify exact 1% TDS on residential or commercial property purchases ≥ ₹50 Lakhs (based on higher of sale price or stamp duty value), calculate joint buyer-seller challan splits, and catch NRI Section 195 triggers early.
          </p>
        </header>

        <PropertyTds26qbClient />

        <div className="flex flex-wrap gap-3 text-xs">
          <Link
            href="/filings/form-26qb-property-tds"
            className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 font-semibold text-slate-800 hover:border-[#b80f68] hover:text-[#b80f68]"
          >
            Read Full Form 26QB &amp; Form 16B Service Guide →
          </Link>
        </div>
      </div>
    </div>
  );
}
