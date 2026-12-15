import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";
import { HUB_CLUSTERS } from "@/data/hubClusters";

export const metadata: Metadata = {
  title: "Pan-India Business, IT & Industrial Compliance Hubs",
  description:
    "Explore localized payroll, GST, accounts outsourcing, and statutory compliance playbooks across Salt Lake Sector V, Peenya Bengaluru, Ambattur-Oragadam Chennai, HITEC City Hyderabad, Bhiwandi MMR & Sanand GIDC.",
  alternates: {
    canonical: "https://servicedialtm.com/hubs",
  },
};

export default function HubsDirectoryPage() {
  const hubs = Object.values(HUB_CLUSTERS);

  return (
    <div className="bg-[#F8F9FA] text-slate-900 min-h-screen">
      <div className="bg-white border-b border-slate-200/70 pt-8 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Business & Industrial Hubs", href: "/hubs" },
            ]}
          />
        </div>
      </div>

      <section className="bg-white border-b border-slate-200/70 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-4xl">
            <span className="inline-block px-3 py-1 rounded-full bg-[#b80f68]/10 text-[#b80f68] text-xs font-mono font-bold uppercase tracking-wider mb-3">
              Industrial, IT &amp; Logistics Corridor Intelligence
            </span>
            <h1 className="font-outfit text-4xl sm:text-5xl font-black text-slate-900">
              Pan-India Business &amp; Industrial Hubs
            </h1>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-3xl">
              Cluster-calibrated statutory playbooks covering local municipal corporations, DISH/SPCB factory rules, State Professional Tax slabs, and corporate GST/Accounts execution across India&apos;s highest-density economic belts.
            </p>
          </div>
          <QuickCallbackStrip
            defaultService="Industrial Corridor Compliance & Payroll Review"
            heading="Deploy Statutory Compliance or Accounts Pod at Your Industrial Zone"
            analyticsChannel="hubs_directory"
          />
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hubs.map((hub) => (
            <Link
              key={hub.slug}
              href={`/hubs/${hub.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-[#b80f68]/50 hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-[#0284c7] text-[11px] font-mono font-bold mb-3">
                  {hub.badge}
                </span>
                <h2 className="font-outfit text-xl font-bold text-slate-900 group-hover:text-[#b80f68] transition-colors mb-2">
                  {hub.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {hub.metaDescription}
                </p>
              </div>
              <span className="text-xs font-bold text-[#b80f68]">Explore Corridor Playbook →</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
