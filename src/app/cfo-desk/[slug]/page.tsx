import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import EavMasterSchema from "@/components/EavMasterSchema";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";
import { CFO_DESK_GUIDES } from "@/data/cfoDeskGuides";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(CFO_DESK_GUIDES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = CFO_DESK_GUIDES[slug];
  if (!guide) return { title: "Guide Not Found" };

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: `https://servicedialtm.com/cfo-desk/${guide.slug}`,
    },
  };
}

export default async function CfoDeskGuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = CFO_DESK_GUIDES[slug];
  if (!guide) notFound();

  const url = `https://servicedialtm.com/cfo-desk/${guide.slug}`;

  return (
    <div className="bg-[#F8F9FA] text-slate-900 min-h-screen">
      <EavMasterSchema
        pageType="ItemPage"
        title={guide.title}
        description={guide.metaDescription}
        url={url}
        breadcrumbs={[
          { name: "Home", url: "https://servicedialtm.com" },
          { name: "CFO Desk", url: "https://servicedialtm.com/cfo-desk" },
          { name: guide.title, url },
        ]}
        faqs={guide.faqs.map((f) => ({ question: f.q, answer: f.a }))}
        serviceData={{
          name: guide.title,
          description: guide.blufSummary,
          serviceType: "Corporate Financial & Tax Governance",
          category: "AccountingService",
        }}
      />

      <div className="bg-white border-b border-slate-200/70 pt-8 pb-4">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "CFO Desk", href: "/cfo-desk" },
              { label: guide.title, href: `/cfo-desk/${guide.slug}` },
            ]}
          />
        </div>
      </div>

      <article className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        <header className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs space-y-5">
          <span className="inline-block px-3 py-1 rounded-full bg-[#b80f68]/10 text-[#b80f68] text-xs font-mono font-bold uppercase tracking-wider">
            {guide.badge}
          </span>
          <h1 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight">
            {guide.title}
          </h1>
          <div className="rounded-2xl border-2 border-[#b80f68]/20 bg-slate-50/70 p-5 text-sm text-slate-800 leading-relaxed">
            <strong className="text-[#b80f68] block text-xs font-mono uppercase tracking-wider mb-1">
              Executive Summary (BLUF)
            </strong>
            {guide.blufSummary}
          </div>
          <QuickCallbackStrip
            defaultService={guide.title}
            heading="Speak Directly With Our CFO & Tax Practice Lead"
            analyticsChannel={`cfo_desk_${guide.slug}`}
          />
        </header>

        {guide.comparisonRows && (
          <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
            <h2 className="font-outfit text-2xl font-bold text-slate-900 mb-4">
              Side-by-Side Comparison Matrix
            </h2>
            <div className="overflow-x-auto border border-slate-200 rounded-2xl">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-700">
                    <th className="py-3 px-4">Evaluation Parameter</th>
                    <th className="py-3 px-4">In-House Hire</th>
                    <th className="py-3 px-4 text-[#b80f68]">Service Dial Managed Pod</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {guide.comparisonRows.map((row) => (
                    <tr key={row.dimension}>
                      <td className="py-3.5 px-4 font-bold text-slate-900">{row.dimension}</td>
                      <td className="py-3.5 px-4 text-slate-600">{row.inHouse}</td>
                      <td className="py-3.5 px-4 font-semibold text-slate-900">{row.serviceDialPod}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {guide.sections.map((sec) => (
          <section
            key={sec.heading}
            className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4"
          >
            <h2 className="font-outfit text-xl sm:text-2xl font-bold text-slate-900">
              {sec.heading}
            </h2>
            <ul className="space-y-3 text-sm text-slate-600 list-disc pl-5 leading-relaxed">
              {sec.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </section>
        ))}

        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="font-outfit text-xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {guide.faqs.map((faq) => (
              <div key={faq.q} className="border border-slate-200 rounded-xl p-4">
                <h3 className="text-sm font-bold text-slate-900 mb-1">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2.5">
            {guide.relatedLinks.map((lnk) => (
              <Link
                key={lnk.href}
                href={lnk.href}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:border-[#b80f68] hover:text-[#b80f68] text-xs font-semibold text-slate-800 transition-colors"
              >
                {lnk.label} →
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
