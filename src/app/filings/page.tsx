import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";
import { B2C_FILINGS_CATALOG } from "@/data/b2cFilings";
import { CITIES_DATA } from "@/data/locations";

export const metadata: Metadata = {
  title: "Express Tax, ITR, Form 26QB Property TDS, GST & Business Filings India",
  description:
    "CA & CMA assisted express filings for Individuals, Freelancers, Property Buyers & MSMEs across India: ITR-1/2/3/4, 1% Property TDS Form 26QB, Income Tax Notice replies, E-Commerce VPOB GST & Udyam Setup.",
  alternates: {
    canonical: "https://servicedialtm.com/filings",
  },
};

export default function B2CFilingsHubPage() {
  const filings = Object.values(B2C_FILINGS_CATALOG);
  const topCities = Object.values(CITIES_DATA).slice(0, 12);

  return (
    <div className="bg-[#F8F9FA] text-slate-900 min-h-screen">
      <div className="bg-white border-b border-slate-200/70 pt-8 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Express Filings (Individual & MSME)", href: "/filings" },
            ]}
          />
        </div>
      </div>

      <section className="bg-white border-b border-slate-200/70 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-4xl">
            <span className="inline-block px-3 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200 text-xs font-mono font-bold uppercase tracking-wider mb-4">
              Individual · Freelancer · Property Buyer · MSME Express Desk
            </span>
            <h1 className="font-outfit text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Fast, error-free{" "}
              <span className="bg-gradient-to-r from-[#b80f68] via-[#2e0d82] to-[#01adf7] bg-clip-text text-transparent">
                Tax, 26QB &amp; Business Filings
              </span>{" "}
              across India.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
              Get real CA/CMA verification before clicking submit—whether you are filing ITR-1 to ITR-4, depositing 1% Form 26QB Property TDS, fixing an Income Tax Notice, launching an Amazon VPOB GST, or registering a sole proprietorship.
            </p>
          </div>

          <QuickCallbackStrip
            defaultService="ITR / Form 26QB / E-Com GST Express Filing"
            badgeText="B2C & MSME Express Desk · Same-Day Checklist"
            heading="Start Your Express Tax or Business Filing Today"
            subheading="Share your phone/WhatsApp — get document checklist & exact transparent fee within 15 minutes."
            analyticsChannel="b2c_filings_hub"
          />
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filings.map((item) => (
              <Link
                key={item.slug}
                href={`/filings/${item.slug}`}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs hover:border-[#b80f68]/50 hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-[#b80f68] text-[11px] font-mono font-bold mb-3">
                    {item.badge}
                  </span>
                  <h2 className="font-outfit text-xl font-bold text-slate-900 group-hover:text-[#b80f68] transition-colors mb-2">
                    {item.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {item.metaDescription}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold">{item.turnaround}</span>
                  <span className="font-bold text-[#b80f68]">Start →</span>
                </div>
              </Link>
            ))}
          </div>

          {/* City Express Directory */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="font-outfit text-xl font-bold text-slate-900 mb-2">
              Popular Metro ITR &amp; Property TDS Desks
            </h2>
            <p className="text-xs text-slate-600 mb-4">
              100% online document pickup &amp; WhatsApp support tailored to local city employers, banks, and registration offices:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
              {topCities.map((c) => (
                <Link
                  key={c.slug}
                  href={`/filings/itr-filing/${c.slug}`}
                  className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 hover:border-[#b80f68] hover:text-[#b80f68] text-center transition-colors"
                >
                  ITR in {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
