import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import EavMasterSchema from "@/components/EavMasterSchema";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";
import { B2C_FILINGS_CATALOG } from "@/data/b2cFilings";
import { CITIES_DATA } from "@/data/locations";

interface PageProps {
  params: Promise<{ intent: string }>;
}

export async function generateStaticParams() {
  return Object.keys(B2C_FILINGS_CATALOG).map((intent) => ({ intent }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { intent } = await params;
  const profile = B2C_FILINGS_CATALOG[intent];
  if (!profile) return { title: "Filing Service Not Found" };

  return {
    title: profile.metaTitle,
    description: profile.metaDescription,
    alternates: {
      canonical: `https://servicedialtm.com/filings/${profile.slug}`,
    },
  };
}

export default async function B2CFilingIntentPage({ params }: PageProps) {
  const { intent } = await params;
  const profile = B2C_FILINGS_CATALOG[intent];
  if (!profile) notFound();

  const url = `https://servicedialtm.com/filings/${profile.slug}`;
  const topCities = Object.values(CITIES_DATA).slice(0, 12);

  return (
    <div className="bg-[#F8F9FA] text-slate-900 min-h-screen">
      <EavMasterSchema
        pageType="ItemPage"
        title={profile.name}
        description={profile.metaDescription}
        url={url}
        breadcrumbs={[
          { name: "Home", url: "https://servicedialtm.com" },
          { name: "Express Filings", url: "https://servicedialtm.com/filings" },
          { name: profile.shortName, url },
        ]}
        faqs={profile.faqs.map((f) => ({ question: f.q, answer: f.a }))}
        serviceData={{
          name: profile.name,
          description: profile.blufSummary,
          serviceType: profile.shortName,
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
            ]}
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        <header className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#b80f68]/10 text-[#b80f68] text-xs font-mono font-bold uppercase tracking-wider">
              {profile.badge}
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
              {profile.turnaround}
            </span>
          </div>

          <h1 className="font-outfit text-3xl sm:text-5xl font-black text-slate-900 leading-tight">
            {profile.name}
          </h1>

          <div className="rounded-2xl border-2 border-[#b80f68]/20 bg-slate-50/70 p-5 text-sm text-slate-800 leading-relaxed">
            <strong className="text-[#b80f68] block text-xs font-mono uppercase tracking-wider mb-1">
              Statutory Direct Answer
            </strong>
            {profile.blufSummary}
          </div>

          <QuickCallbackStrip
            defaultService={profile.shortName}
            badgeText={profile.startingFeeNote}
            heading={`Start Your ${profile.shortName} Filing With CA / CMA Review`}
            subheading="100% online document pickup & WhatsApp updates — Pan-India."
            analyticsChannel={`b2c_intent_${profile.slug}`}
          />
        </header>

        {/* Rules + Document Checklist */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="font-outfit text-xl font-bold text-slate-900">
              Applicable Indian Statutory Rules
            </h2>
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
              Documents Required
            </h2>
            <ul className="space-y-3 text-sm text-slate-700">
              {profile.checklist.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <span className="text-emerald-600 font-bold shrink-0">✓</span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-slate-100">
              <Link
                href={`/contact?service=${encodeURIComponent(profile.shortName)}`}
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-slate-900 hover:bg-[#b80f68] text-white text-xs sm:text-sm font-bold transition-colors"
              >
                Upload Scope &amp; Book Full Consultation →
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs + Related + City Hubs */}
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
          <h2 className="font-outfit text-xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {profile.faqs.map((faq) => (
              <div key={faq.q} className="border border-slate-200 rounded-xl p-4">
                <h3 className="text-sm font-bold text-slate-900 mb-1">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2.5">
            {profile.relatedLinks.map((lnk) => (
              <Link
                key={lnk.href}
                href={lnk.href}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:border-[#b80f68] hover:text-[#b80f68] text-xs font-semibold text-slate-800 transition-colors"
              >
                {lnk.label} →
              </Link>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              City Express Desks for {profile.shortName}
            </h3>
            <div className="flex flex-wrap gap-2">
              {topCities.map((c) => (
                <Link
                  key={c.slug}
                  href={`/filings/${profile.slug}/${c.slug}`}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-[#b80f68] hover:text-[#b80f68] text-xs font-medium text-slate-700"
                >
                  {profile.shortName} in {c.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
