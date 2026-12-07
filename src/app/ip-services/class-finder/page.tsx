import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ClassFinderClient from "@/components/ip/ClassFinderClient";
import { NICE_CLASSES } from "@/data/niceClasses";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Trademark Class Finder India (Nice Classification 1–45)",
  description:
    "Search all 45 Nice Classification trademark classes in India by product or service. Find the right class for food, spices, packaged water, apparel, SaaS, retail & legal filings.",
  alternates: {
    canonical: "https://servicedialtm.com/ip-services/class-finder",
  },
  openGraph: {
    title: "Trademark Class Finder (Classes 1–45) | Service Dial",
    description:
      "Instant Nice Classification 12th Edition directory for Indian trademark applications (Form TM-A).",
    url: "https://servicedialtm.com/ip-services/class-finder",
    siteName: "Service Dial",
    locale: "en_IN",
    type: "website",
  },
};

export default function TrademarkClassFinderPage() {
  return (
    <div className="bg-sd-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "IP Services", href: "/ip-services" },
            { label: "Nice Class Finder", href: "/ip-services/class-finder" },
          ]}
        />

        {/* Hero Header */}
        <header className="mt-4 bg-white border border-sd-border rounded-2xl p-6 sm:p-10 shadow-sm mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 bg-sd-pink/10 text-sd-pink text-xs font-bold rounded-full uppercase tracking-wider font-mono">
              Nice Classification · 12th Edition
            </span>
            <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold rounded-full">
              Classes 1–34 Goods · Classes 35–45 Services
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            Trademark Class Finder <span className="text-[#b80f68]">(India 2026)</span>
          </h1>
          <p className="mt-3 text-base text-slate-600 max-w-4xl leading-relaxed">
            Filing under an incorrect Nice class leaves your brand unprotected or triggers CGPDTM Examination Objections. Search your exact product or service below to jump directly to statutory goods lists, multi-class recommendations, and Form TM-A fees.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/ip-services/tools/fee-calculator"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
            >
              Calculate TM-A Registration Cost →
            </Link>
            <Link
              href="/contact?service=trademark"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold transition-colors"
            >
              Request Product Class Verification
            </Link>
          </div>
        </header>

        {/* Interactive Class Finder Grid */}
        <section className="mb-14">
          <ClassFinderClient classes={NICE_CLASSES} />
        </section>
      </div>
    </div>
  );
}
