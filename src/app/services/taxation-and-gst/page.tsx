import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ScrollReveal from "@/components/ScrollReveal";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";
import { getSubServicesByPillar } from "@/data/subservices";
import { CITIES_DATA } from "@/data/locations";

export const metadata: Metadata = {
  title: "Taxation, GST Retainers, DRC-01 Notice Defense, 44AB & ROC Filing",
  description:
    "Pan-India corporate taxation & GST governance: monthly GSTR-1/3B + 2B ITC matching, ASMT-10/DRC-01 notice replies, E-Commerce VPOB GST, Section 44AB tax audit, TDS 24Q/26Q, and ROC AOC-4/MGT-7.",
  alternates: { canonical: "https://servicedialtm.com/services/taxation-and-gst" },
};

const B2C_SHORTCUTS = [
  { label: "ITR-1 / ITR-3 / ITR-4 Filing", href: "/filings/itr-filing" },
  { label: "Property TDS Form 26QB (1%)", href: "/filings/form-26qb-property-tds" },
  { label: "Income Tax Notice Resolution", href: "/filings/tax-notice-resolution" },
  { label: "E-Commerce VPOB GST", href: "/filings/ecommerce-gst-vpob" },
];

export default function TaxationAndGstPillarPage() {
  const subservices = getSubServicesByPillar("taxation-and-gst");
  const topCities = Object.values(CITIES_DATA).slice(0, 18);

  return (
    <div className="relative min-h-screen bg-[#F8F9FA] text-slate-900 overflow-hidden">
      <div className="relative pt-8 pb-4 border-b border-slate-200/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Taxation, GST & MCA", href: "/services/taxation-and-gst" },
            ]}
          />
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative py-14 sm:py-20 bg-white border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <ScrollReveal direction="up" distance={20}>
            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                <span className="inline-flex items-center text-xs font-mono font-bold uppercase tracking-wider text-[#b80f68] bg-[#b80f68]/10 border border-[#b80f68]/20 rounded-full px-3 py-1">
                  PILLAR 05 · TAXATION, GST &amp; MCA DESK
                </span>
                <span className="inline-flex items-center text-xs font-mono font-semibold text-[#0284c7] bg-[#0284c7]/10 border border-[#0284c7]/20 rounded-full px-3 py-1">
                  GSTR-2B · Sec 44AB · ROC V3 Ready
                </span>
              </div>

              <h1 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.08] mb-5">
                Direct &amp; indirect taxation.{" "}
                <span className="bg-gradient-to-r from-[#b80f68] via-[#2e0d82] to-[#01adf7] bg-clip-text text-transparent">
                  Zero-notice GST, TDS &amp; ROC execution.
                </span>
              </h1>

              <p className="font-sans text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
                Protect working capital from GSTR-2B ITC blocks, DRC-01 demand orders, Section 40(a)(ia) TDS disallowances, and ₹100/day MCA additional fees with one integrated CA/CMA compliance retainer.
              </p>
            </div>
          </ScrollReveal>

          <QuickCallbackStrip
            defaultService="GST Retainer, TDS & ROC Annual Compliance"
            badgeText="Direct Tax & GST Compliance Desk · Replies in 15 Mins"
            heading="Need Urgent GST Notice Defense, Retainer Quote, or Tax Audit?"
            subheading="Routed straight to our Senior GST & Direct Tax Practice Lead under bilateral NDA."
            analyticsChannel="taxation_pillar_hero"
          />
        </div>
      </section>

      {/* Core B2B Taxation Practices */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#b80f68] block mb-2">
              Specialist B2B Tax Practices
            </span>
            <h2 className="font-outfit text-2xl sm:text-3xl font-black text-slate-900 mb-6">
              Corporate Taxation, GST &amp; Secretarial Retainers
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {subservices.map((sub) => (
                <Link
                  key={sub.slug}
                  href={`/services/taxation-and-gst/${sub.slug}`}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-[#b80f68]/50 hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-[#0284c7] text-[11px] font-mono font-bold mb-3">
                      {sub.badge}
                    </span>
                    <h3 className="font-outfit text-lg font-bold text-slate-900 group-hover:text-[#b80f68] transition-colors mb-2">
                      {sub.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {sub.metaDescription}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#b80f68]">
                    View Statutory Scope &amp; SLAs →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Individual / B2C Express Cross-Link */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
                  Individual, Freelancer &amp; Property Buyer Desk
                </span>
                <h2 className="font-outfit text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                  Looking for Personal ITR, Form 26QB Property TDS, or E-Commerce VPOB GST?
                </h2>
              </div>
              <Link
                href="/filings"
                className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-[#b80f68] transition-colors shrink-0"
              >
                Open B2C Express Filings →
              </Link>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {B2C_SHORTCUTS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 hover:border-[#b80f68] hover:text-[#b80f68] transition-colors"
                >
                  {item.label} →
                </Link>
              ))}
            </div>
          </div>

          {/* City Hubs */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="font-outfit text-xl font-bold text-slate-900 mb-2">
              Pan-India City Taxation &amp; GST Advisory Hubs
            </h2>
            <p className="text-xs text-slate-600 mb-5">
              State SGST, CGST, TDS &amp; Registrar of Companies (RoC) coverage across India&apos;s major commercial corridors:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
              {topCities.map((c) => (
                <Link
                  key={c.slug}
                  href={`/services/taxation-and-gst/${c.slug}`}
                  className="px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:border-[#b80f68] hover:text-[#b80f68] text-xs font-semibold text-slate-800 text-center transition-colors"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
