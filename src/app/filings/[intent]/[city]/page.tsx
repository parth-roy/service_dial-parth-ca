import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import EavMasterSchema from "@/components/EavMasterSchema";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";
import { B2C_FILINGS_CATALOG } from "@/data/b2cFilings";
import { CITIES_DATA } from "@/data/locations";
import { CITY_ALIASES } from "@/context/CityContext";
import { isCityIndexable } from "@/lib/cityContentQuality";
import { getGeoStatutoryProfile } from "@/data/geoStatutoryDictionary";

interface PageProps {
  params: Promise<{ intent: string; city: string }>;
}

export const dynamicParams = true;
export const revalidate = 86400;

export async function generateStaticParams() {
  const intents = Object.keys(B2C_FILINGS_CATALOG);
  const topCities = Object.keys(CITIES_DATA).filter((slug) => isCityIndexable(slug)).slice(0, 20);
  const params: { intent: string; city: string }[] = [];
  for (const intent of intents) {
    for (const city of topCities) {
      params.push({ intent, city });
    }
  }
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { intent, city: rawCity } = await params;
  const canonicalCitySlug = CITY_ALIASES[rawCity.toLowerCase()] || rawCity.toLowerCase();
  const profile = B2C_FILINGS_CATALOG[intent];
  const city = CITIES_DATA[canonicalCitySlug];
  if (!profile || !city) return { title: "Filing Desk Not Found" };

  const indexable = isCityIndexable(city.slug);
  const url = `https://servicedialtm.com/filings/${profile.slug}/${city.slug}`;

  return {
    title: `${profile.shortName} in ${city.name}, ${city.state} | Express CA Desk`,
    description: `${profile.shortName} online in ${city.name}, ${city.state}. CA/CMA verification, same-day checklist, and statutory compliance aligned with ${city.state} tax & RoC jurisdiction.`,
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical: url },
  };
}

export default async function B2CCityFilingPage({ params }: PageProps) {
  const { intent, city: rawCity } = await params;
  const canonicalCitySlug = CITY_ALIASES[rawCity.toLowerCase()] || rawCity.toLowerCase();
  if (canonicalCitySlug !== rawCity) {
    permanentRedirect(`/filings/${intent}/${canonicalCitySlug}`);
  }

  const profile = B2C_FILINGS_CATALOG[intent];
  const city = CITIES_DATA[canonicalCitySlug];
  if (!profile || !city) notFound();

  const indexable = isCityIndexable(city.slug);
  const geoStat = getGeoStatutoryProfile(city.slug);
  const url = `https://servicedialtm.com/filings/${profile.slug}/${city.slug}`;

  return (
    <div className="bg-[#F8F9FA] text-slate-900 min-h-screen">
      <EavMasterSchema
        pageType="ItemPage"
        title={`${profile.shortName} in ${city.name}, ${city.state}`}
        description={profile.metaDescription}
        url={url}
        skipFaqSchema={!indexable}
        breadcrumbs={[
          { name: "Home", url: "https://servicedialtm.com" },
          { name: "Express Filings", url: "https://servicedialtm.com/filings" },
          { name: profile.shortName, url: `https://servicedialtm.com/filings/${profile.slug}` },
          { name: city.name, url },
        ]}
        faqs={profile.faqs.map((f) => ({ question: f.q, answer: f.a }))}
        serviceData={{
          name: `${profile.shortName} in ${city.name}`,
          description: profile.blufSummary,
          serviceType: profile.shortName,
          areaServed: city.name,
          areaServedUri: city.wikipediaUri,
          category: "TaxService",
        }}
      />

      <div className="bg-white border-b border-slate-200/70 pt-8 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Express Filings", href: "/filings" },
              { label: profile.shortName, href: `/filings/${profile.slug}` },
              { label: city.name, href: `/filings/${profile.slug}/${city.slug}` },
            ]}
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        <header className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#b80f68]/10 text-[#b80f68] text-xs font-mono font-bold uppercase tracking-wider">
              {city.name}, {city.state} Express Desk
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
              {profile.turnaround}
            </span>
          </div>

          <h1 className="font-outfit text-3xl sm:text-5xl font-black text-slate-900 leading-tight">
            {profile.shortName} in <span className="text-[#b80f68]">{city.name}</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
            100% online document pickup &amp; CA-verified e-filing for professionals, property buyers, and MSME founders in {city.name} ({city.state}).{" "}
            {geoStat
              ? `Local jurisdiction filings align cleanly with ${geoStat.rocBench}, ${geoStat.gstJurisdiction}, and ${geoStat.trademarkRegistry} Bench.`
              : `Backed by pan-India statutory representation under ${city.state} rules.`}
          </p>

          <QuickCallbackStrip
            defaultService={`${profile.shortName} (${city.name})`}
            defaultCity={city.name}
            badgeText={profile.startingFeeNote}
            heading={`Request ${profile.shortName} Callback for ${city.name}`}
            analyticsChannel={`b2c_city_${profile.slug}`}
          />
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="font-outfit text-xl font-bold text-slate-900">
              {city.name} Jurisdiction &amp; Statutory Rules
            </h2>
            {geoStat && (
              <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200 text-xs space-y-1.5 text-slate-700">
                <p><strong>RoC / MCA Jurisdiction:</strong> {geoStat.rocBench}</p>
                <p><strong>GST Commissionerate:</strong> {geoStat.gstJurisdiction}</p>
                <p><strong>Municipal Trade License:</strong> {geoStat.municipalTradeAct}</p>
                <p><strong>Trademark Registry Bench:</strong> {geoStat.trademarkRegistry}</p>
              </div>
            )}
            <div className="space-y-3">
              {profile.statutoryRules.map((rule) => (
                <div key={rule.label} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 className="text-sm font-bold text-slate-900">{rule.label}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{rule.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="font-outfit text-xl font-bold text-slate-900">
              Checklist Before Submitting
            </h2>
            <ul className="space-y-3 text-sm text-slate-700">
              {profile.checklist.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <span className="text-emerald-600 font-bold shrink-0">✓</span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2.5">
              {profile.relatedLinks.map((lnk) => (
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
