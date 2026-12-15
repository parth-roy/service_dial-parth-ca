import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";
import { CFO_DESK_GUIDES } from "@/data/cfoDeskGuides";

export const metadata: Metadata = {
  title: "CFO & Controller Compliance Desk: TCO, GST Notices & Monthly Close",
  description:
    "Decision-maker playbooks for Indian CFOs, Directors & Founders: Outsourced Accounts vs In-House TCO benchmarks, GST DRC-01/ASMT-10 defense, and monthly statutory close calendars.",
  alternates: {
    canonical: "https://servicedialtm.com/cfo-desk",
  },
};

export default function CfoDeskHubPage() {
  const guides = Object.values(CFO_DESK_GUIDES);

  return (
    <div className="bg-[#F8F9FA] text-slate-900 min-h-screen">
      <div className="bg-white border-b border-slate-200/70 pt-8 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "CFO & Controller Desk", href: "/cfo-desk" },
            ]}
          />
        </div>
      </div>

      <section className="bg-white border-b border-slate-200/70 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-4xl">
            <span className="inline-block px-3 py-1 rounded-full bg-[#b80f68]/10 text-[#b80f68] text-xs font-mono font-bold uppercase tracking-wider mb-4">
              Procurement &amp; Finance Governance Center
            </span>
            <h1 className="font-outfit text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
              CFO &amp; Controller Decision Desk
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
              Practical TCO comparisons, statutory close calendars, and GST/Income Tax notice response SOPs built for Indian CFOs, founders, and finance heads evaluating outsourced execution.
            </p>
          </div>

          <QuickCallbackStrip
            defaultService="Outsourced Accounts Dept & CFO Governance Review"
            heading="Request a Confidential Finance & Tax Governance Assessment"
            subheading="Share your current team size or notice issue — our Senior CMA/CA Desk responds under bilateral NDA."
            analyticsChannel="cfo_desk_hub"
          />
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {guides.map((g) => (
            <Link
              key={g.slug}
              href={`/cfo-desk/${g.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs hover:border-[#b80f68]/50 hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-[#0284c7] text-[11px] font-mono font-bold mb-3">
                  {g.badge}
                </span>
                <h2 className="font-outfit text-xl font-bold text-slate-900 group-hover:text-[#b80f68] transition-colors mb-2.5">
                  {g.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                  {g.metaDescription}
                </p>
              </div>
              <span className="text-xs font-bold text-[#b80f68]">Read CFO Playbook →</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
