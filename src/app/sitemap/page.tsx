import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import SitemapDirectoryClient from "@/components/SitemapDirectoryClient";
import { CITIES_DATA, STATES_DATA } from "@/data/locations";
import { SERVICES_CATALOG } from "@/data/services";
import { SUBSERVICES_CATALOG } from "@/data/subservices";
import { B2C_FILINGS_CATALOG } from "@/data/b2cFilings";
import { CFO_DESK_GUIDES } from "@/data/cfoDeskGuides";
import { HUB_CLUSTERS } from "@/data/hubClusters";
import { isCityIndexable } from "@/lib/cityContentQuality";

export const metadata: Metadata = {
  title: "HTML Sitemap & Pan-India Tax, Accounts, Payroll & IP Directory",
  description:
    "Complete navigable directory of Service Dial's Pan-India B2B & B2C services: Accounts Department, GST & Tax Audit, Express ITR & Form 26QB Filings, Payroll, Labour Compliance, Calculators & Trademark Registry Guides.",
  alternates: {
    canonical: "https://servicedialtm.com/sitemap",
  },
};

export default function HtmlSitemapPage() {
  const pillars = Object.values(SERVICES_CATALOG);
  const subservices = Object.values(SUBSERVICES_CATALOG);
  const filings = Object.values(B2C_FILINGS_CATALOG);
  const guides = Object.values(CFO_DESK_GUIDES);
  const hubs = Object.values(HUB_CLUSTERS);
  const states = Object.values(STATES_DATA).map((s) => ({ slug: s.slug, name: s.name }));
  const cities = Object.values(CITIES_DATA).map((c) => ({
    slug: c.slug,
    name: c.name,
    state: c.state,
    stateSlug: c.stateSlug,
    tier: c.tier,
    indexable: isCityIndexable(c.slug),
  }));

  return (
    <div className="bg-[#F8F9FA] text-slate-900 min-h-screen">
      <div className="bg-white border-b border-slate-200/70 pt-8 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "HTML Sitemap & Directory", href: "/sitemap" },
            ]}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <header className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs space-y-3">
          <span className="inline-block px-3 py-1 rounded-full bg-[#b80f68]/10 text-[#b80f68] text-xs font-mono font-bold uppercase tracking-wider">
            Master Crawling &amp; Navigation Index
          </span>
          <h1 className="font-outfit text-3xl sm:text-5xl font-black text-slate-900">
            Service Dial Pan-India Directory
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            Browse all corporate Accounting, GST, Taxation, Payroll, Statutory Compliance, Express B2C Filing, IP/Trademark, Calculator, and Industrial Hub portals across India.
          </p>
        </header>

        {/* Pillars, B2C Filings & Decision Desks */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3">
            <h2 className="font-outfit text-lg font-bold text-slate-900">
              5 Core B2B Practice Pillars
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm">
              {pillars.map((p) => (
                <li key={p.slug}>
                  <Link href={`/services/${p.slug}`} className="text-slate-700 hover:text-[#b80f68] font-medium">
                    {p.name} →
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/ip-services" className="text-slate-700 hover:text-[#b80f68] font-medium">
                  IP &amp; Trademark Services Hub →
                </Link>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3">
            <h2 className="font-outfit text-lg font-bold text-slate-900">
              B2C &amp; MSME Express Filings
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm">
              {filings.map((f) => (
                <li key={f.slug}>
                  <Link href={`/filings/${f.slug}`} className="text-slate-700 hover:text-[#0284c7] font-medium">
                    {f.name} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3">
            <h2 className="font-outfit text-lg font-bold text-slate-900">
              CFO Desk, Tools &amp; Industrial Hubs
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/cfo-desk/${g.slug}`} className="text-slate-700 hover:text-[#b80f68] font-medium">
                    {g.title} →
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/tools/accounts-department-tco-calculator" className="text-slate-700 hover:text-[#b80f68] font-medium">
                  Accounts Department TCO Calculator →
                </Link>
              </li>
              <li>
                <Link href="/tools/property-tds-26qb-calculator" className="text-slate-700 hover:text-[#b80f68] font-medium">
                  Form 26QB Property TDS Calculator →
                </Link>
              </li>
              <li>
                <Link href="/ip-services/class-finder" className="text-slate-700 hover:text-[#b80f68] font-medium">
                  Nice Trademark Class Finder (1–45) →
                </Link>
              </li>
            </ul>
          </div>
        </section>

        {/* Specialist Practices & Business Hubs */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3">
            <h2 className="font-outfit text-lg font-bold text-slate-900">
              Specialist B2B Practices ({subservices.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {subservices.map((sub) => (
                <Link
                  key={sub.slug}
                  href={`/services/${sub.pillarSlug}/${sub.slug}`}
                  className="text-slate-700 hover:text-[#b80f68] truncate"
                >
                  • {sub.shortTitle}
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3">
            <h2 className="font-outfit text-lg font-bold text-slate-900">
              Pan-India Industrial &amp; IT Corridors ({hubs.length})
            </h2>
            <div className="space-y-2 text-xs sm:text-sm">
              {hubs.map((h) => (
                <div key={h.slug}>
                  <Link href={`/hubs/${h.slug}`} className="text-slate-700 hover:text-[#b80f68] font-medium">
                    • {h.name} →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Quality-Gated City Matrix */}
        <section className="space-y-4">
          <h2 className="font-outfit text-2xl font-bold text-slate-900">
            Pan-India City Service Directory
          </h2>
          <SitemapDirectoryClient cities={cities} states={states} />
        </section>
      </div>
    </div>
  );
}
