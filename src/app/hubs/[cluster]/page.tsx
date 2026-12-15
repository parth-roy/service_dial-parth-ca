import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import EavMasterSchema from "@/components/EavMasterSchema";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";
import { HUB_CLUSTERS } from "@/data/hubClusters";
import { getGeoStatutoryProfile } from "@/data/geoStatutoryDictionary";

interface PageProps {
  params: Promise<{ cluster: string }>;
}

export async function generateStaticParams() {
  return Object.keys(HUB_CLUSTERS).map((cluster) => ({ cluster }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { cluster } = await params;
  const hub = HUB_CLUSTERS[cluster];
  if (!hub) return { title: "Business Hub Not Found" };

  return {
    title: hub.metaTitle,
    description: hub.metaDescription,
    alternates: { canonical: `https://servicedialtm.com/hubs/${hub.slug}` },
  };
}

export default async function HubClusterPage({ params }: PageProps) {
  const { cluster } = await params;
  const hub = HUB_CLUSTERS[cluster];
  if (!hub) notFound();

  const geoStat = getGeoStatutoryProfile(hub.citySlug);
  const url = `https://servicedialtm.com/hubs/${hub.slug}`;

  return (
    <div className="bg-[#F8F9FA] text-slate-900 min-h-screen">
      <EavMasterSchema
        pageType="ItemPage"
        title={hub.headline}
        description={hub.metaDescription}
        url={url}
        breadcrumbs={[
          { name: "Home", url: "https://servicedialtm.com" },
          { name: "Business Hubs", url: "https://servicedialtm.com/hubs" },
          { name: hub.name, url },
        ]}
        serviceData={{
          name: hub.headline,
          description: hub.blufSummary,
          serviceType: "Accounts, Taxation, Payroll & Statutory Compliance",
          areaServed: hub.name,
          category: "AccountingService",
        }}
      />

      <div className="bg-white border-b border-slate-200/70 pt-8 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Business Hubs", href: "/hubs" },
              { label: hub.name, href: `/hubs/${hub.slug}` },
            ]}
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        <header className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs space-y-6">
          <span className="inline-block px-3 py-1 rounded-full bg-[#b80f68]/10 text-[#b80f68] text-xs font-mono font-bold uppercase tracking-wider">
            {hub.badge}
          </span>
          <h1 className="font-outfit text-3xl sm:text-5xl font-black text-slate-900 leading-tight">
            {hub.headline}
          </h1>
          <div className="rounded-2xl border-2 border-[#b80f68]/20 bg-slate-50/70 p-5 text-sm text-slate-800 leading-relaxed">
            {hub.blufSummary}
          </div>
          <QuickCallbackStrip
            defaultService={`Compliance, Payroll & Tax (${hub.name})`}
            defaultCity={geoStat?.cityName || hub.state}
            heading={`Request Proposal for ${hub.name}`}
            analyticsChannel={`hub_${hub.slug}`}
          />
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="font-outfit text-xl font-bold text-slate-900">
              Corridor Statutory Rules &amp; Local Highlights
            </h2>
            <div className="space-y-3">
              {hub.statutoryHighlights.map((item) => (
                <div key={item.label} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 className="text-sm font-bold text-slate-900">{item.label}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="font-outfit text-xl font-bold text-slate-900">
              Jurisdiction Authorities &amp; Dominant Sectors
            </h2>
            <div className="flex flex-wrap gap-2 mb-3">
              {hub.dominantSectors.map((sec) => (
                <span key={sec} className="px-3 py-1 rounded-lg bg-slate-100 text-xs font-semibold text-slate-800">
                  {sec}
                </span>
              ))}
            </div>
            {geoStat && (
              <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200 text-xs space-y-1.5 text-slate-700">
                <p><strong>Municipal Act:</strong> {geoStat.municipalTradeAct}</p>
                <p><strong>GST Commissionerate:</strong> {geoStat.gstJurisdiction}</p>
                <p><strong>RoC Jurisdiction:</strong> {geoStat.rocBench}</p>
                <p><strong>Trademark Registry Bench:</strong> {geoStat.trademarkRegistry}</p>
              </div>
            )}
            <div className="pt-3 flex flex-wrap gap-2.5">
              {hub.recommendedServices.map((lnk) => (
                <Link
                  key={lnk.href}
                  href={lnk.href}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:border-[#b80f68] hover:text-[#b80f68] text-xs font-semibold text-slate-800"
                >
                  {lnk.label} →
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
