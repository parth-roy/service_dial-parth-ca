import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import AccountsTcoCalculatorClient from "@/components/calculator/AccountsTcoCalculatorClient";

export const metadata: Metadata = {
  title: "Outsourced Accounts Department TCO Calculator (In-House vs Managed Pod)",
  description:
    "Compare monthly & annual total cost of ownership (TCO) between hiring in-house Tally accountants + external CA vs Service Dial's managed Accounts Department pod in India.",
  alternates: {
    canonical: "https://servicedialtm.com/tools/accounts-department-tco-calculator",
  },
};

export default function AccountsTcoCalculatorPage() {
  return (
    <div className="bg-[#F8F9FA] text-slate-900 min-h-screen">
      <div className="bg-white border-b border-slate-200/70 pt-8 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Tools", href: "/tools" },
              { label: "Accounts Department TCO Calculator", href: "/tools/accounts-department-tco-calculator" },
            ]}
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        <header className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs space-y-3">
          <span className="inline-block px-3 py-1 rounded-full bg-[#b80f68]/10 text-[#b80f68] text-xs font-mono font-bold uppercase tracking-wider">
            CFO &amp; SME Cost Benchmark
          </span>
          <h1 className="font-outfit text-3xl sm:text-5xl font-black text-slate-900">
            In-House vs Outsourced Accounts Department TCO Calculator
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            Benchmark true in-house accounting costs (salary, 16% statutory overheads, ERP seats, backfill, and CA review) against a fractional Service Dial Accounts Pod with Day-5 close &amp; GSTR-2B protection.
          </p>
        </header>

        <AccountsTcoCalculatorClient />

        <div className="flex flex-wrap gap-3 text-xs">
          <Link
            href="/cfo-desk/in-house-accountant-vs-outsourced-tco"
            className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 font-semibold text-slate-800 hover:border-[#b80f68] hover:text-[#b80f68]"
          >
            Read Full TCO Playbook →
          </Link>
          <Link
            href="/services/finance-and-audit/outsourced-accounts-department"
            className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 font-semibold text-slate-800 hover:border-[#b80f68] hover:text-[#b80f68]"
          >
            Explore Outsourced Accounts Department →
          </Link>
        </div>
      </div>
    </div>
  );
}
