import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import HearingCauseListsClient from "@/components/ip/HearingCauseListsClient";

export const metadata: Metadata = {
  title: "Trademark Hearing Cause Lists Lookup (CGPDTM / TLA Virtual Benches)",
  description:
    "Check Trade Marks Registry Show-Cause & TLA virtual hearing cause list schedules across Mumbai, New Delhi, Chennai, Kolkata, and Ahmedabad benches, plus adjournment Form TM-M rules.",
  alternates: {
    canonical: "https://servicedialtm.com/ip-services/tools/hearing-cause-lists",
  },
};

export default function HearingCauseListsPage() {
  return (
    <div className="bg-sd-bg min-h-screen py-10 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Hero */}
        <header className="bg-white border border-sd-border rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 text-sd-pink text-xs font-bold mb-4 border border-pink-100">
            <span>Show-Cause &amp; TLA Virtual Hearing Desk</span>
          </div>
          <h1 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
            Trademark Hearing Cause Lists{" "}
            <span className="text-sd-pink">(India Benches)</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            When an application reaches <span className="font-semibold text-slate-900">&quot;Ready for Show Cause Hearing&quot;</span> under Section 9 or Section 11, CGPDTM allots a Cisco Webex or NIC VC room at the appropriate jurisdiction bench (Mumbai, Delhi, Chennai, Kolkata, or Ahmedabad). Missing a scheduled slot without an adjournment request risks abandonment.
          </p>
        </header>

        <HearingCauseListsClient />

        {/* Statutory Practitioner Guidance */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-sd-border rounded-2xl p-6 sm:p-8 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sd-pink">
              <span>Non-Appearance &amp; Adjournment Rules</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              How to Handle Short-Notice Show-Cause Hearings
            </h2>
            <ul className="text-sm text-slate-600 space-y-2.5 leading-relaxed list-disc pl-5">
              <li>
                <span className="font-semibold text-slate-900">Form TM-M Adjournment:</span> File at least 3 days prior to the hearing date (Rule 50, Trade Marks Rules 2017) with a valid reason if evidence is still being compiled.
              </li>
              <li>
                <span className="font-semibold text-slate-900">User Affidavit &amp; Invoices:</span> For Section 9(1)(a)/(b) acquired distinctiveness, carry GST invoices, packaging proofs, and social/domain screenshots pre-dating your claimed user date.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Authorization (TM-48):</span> Ensure a valid Form TM-48 Power of Attorney is on record in the e-Register before counsel logs into the virtual room.
              </li>
            </ul>
          </div>

          <div className="bg-white border border-sd-border rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">
                Related IP Registry Tools
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Cross-check live application status, review your jurisdiction office coverage, or verify government vs attorney fees before your hearing date.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <Link
                  href="/ip-services/tools/status-check"
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:border-sd-pink hover:text-sd-pink"
                >
                  e-Register Status Check
                </Link>
                <Link
                  href="/ip-services/tools/fee-calculator"
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:border-sd-pink hover:text-sd-pink"
                >
                  TM Fee Calculator
                </Link>
                <Link
                  href="/ip-services/class-finder"
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:border-sd-pink hover:text-sd-pink"
                >
                  Nice Class Finder (1–45)
                </Link>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <a
                href="https://ipindia.gov.in/trade-marks-track-proceedings-hearing-cause-lists-trade-marks-show-cause-list.htm"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-slate-600 hover:text-sd-pink inline-flex items-center gap-1"
              >
                <span>IP India Cause List Portal ↗</span>
              </a>
              <Link
                href="/contact?service=show-cause-hearing"
                className="px-4 py-2.5 rounded-xl bg-sd-pink text-white text-xs font-bold hover:opacity-90 inline-flex items-center gap-1.5"
              >
                <span>Book Hearing Attorney →</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
