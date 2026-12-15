"use client";

import React, { useState } from "react";
import { useCity } from "@/context/CityContext";
import { trackEvent } from "@/lib/analytics";

interface QuickCallbackStripProps {
  defaultService?: string;
  defaultCity?: string;
  badgeText?: string;
  heading?: string;
  subheading?: string;
  analyticsChannel?: string;
  className?: string;
}

export default function QuickCallbackStrip({
  defaultService = "Outsourced Accounts, GST & Payroll Retainer",
  defaultCity,
  badgeText = "Instant Specialist Callback · Under Bilateral NDA",
  heading = "Get a Custom Retainer Quote or Filing Callback in 15 Minutes",
  subheading = "Direct assignment to our CA / CMA / Legal Compliance Desk — zero spam.",
  analyticsChannel = "quick_callback_strip",
  className = "",
}: QuickCallbackStripProps) {
  const { currentCity } = useCity();
  const activeCity = defaultCity || currentCity?.name || "Pan-India";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [scope, setScope] = useState(defaultService);
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<{ leadId: string; desk?: string } | null>(null);

  const waText = encodeURIComponent(
    `Hello Service Dial Team, I need assistance with ${scope || defaultService} (${activeCity}). Please share pricing & checklist.`
  );
  const waHref = `https://wa.me/918777864949?text=${waText}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError("");

    const digits = phone.replace(/\D/g, "");
    if (name.trim().length < 2) {
      setError("Please enter your name or company name.");
      return;
    }
    if (digits.length < 7 || digits.length > 15) {
      setError("Please enter a valid 7–15 digit phone or WhatsApp number.");
      return;
    }
    if (!dpdpConsent) {
      setError("Please accept DPDP Act data consent to submit.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/lead-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          service: scope.trim() || defaultService,
          channel: "Direct Form",
          city: activeCity,
          sourceUrl: typeof window !== "undefined" ? window.location.href : "https://servicedialtm.com",
          message: `Quick Callback Strip — Service: ${scope} | City: ${activeCity}`,
          dpdpConsent: true,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.saved) {
        setError(data?.error || "Could not save request. Please use WhatsApp or call +91 87778 64949.");
        return;
      }

      trackEvent("lead_submitted", {
        channel: analyticsChannel,
        service: scope || defaultService,
        city: activeCity,
        lead_id: data.leadId,
      });

      setSubmitted({ leadId: data.leadId, desk: data.desk });
      setName("");
      setPhone("");
      setDpdpConsent(false);
    } catch {
      setError("Network error. Please connect via WhatsApp or call +91 87778 64949.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#b80f68]">
            {badgeText}
          </span>
          <h3 className="font-outfit text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
            {heading}
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">{subheading}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <a
            href="tel:+918777864949"
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:border-slate-400 font-bold text-slate-800 transition-colors"
          >
            Call +91 87778 64949
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", {
                source: analyticsChannel,
                service: scope,
                city: activeCity,
              })
            }
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors"
          >
            WhatsApp Desk ↗
          </a>
        </div>
      </div>

      {submitted ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs sm:text-sm text-emerald-950">
          <strong>Request Confirmed (Ref: {submitted.leadId})</strong> — Assigned to{" "}
          <span className="font-semibold">{submitted.desk || "Service Dial Advisory Desk"}</span>. Expect a response shortly.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name / Company *"
              className="md:col-span-4 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:border-[#b80f68] focus:bg-white"
              required
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Mobile / WhatsApp (+91) *"
              className="md:col-span-3 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:border-[#b80f68] focus:bg-white"
              required
            />
            <input
              type="text"
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              placeholder="Service Needed (e.g. GST, Accounts, ITR, Payroll)"
              className="md:col-span-3 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:border-[#b80f68] focus:bg-white"
            />
            <button
              type="submit"
              disabled={loading}
              className="md:col-span-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#b80f68] via-[#2e0d82] to-[#01adf7] text-white text-xs sm:text-sm font-bold hover:opacity-95 disabled:opacity-60 transition-opacity"
            >
              {loading ? "Saving..." : "Request Call →"}
            </button>
          </div>

          <label className="flex items-start gap-2 text-[11px] text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={dpdpConsent}
              onChange={(e) => setDpdpConsent(e.target.checked)}
              className="mt-0.5 accent-[#b80f68]"
            />
            <span>
              I agree under the DPDP Act 2023 to be contacted by Service Dial regarding my inquiry for{" "}
              <strong className="text-slate-800">{activeCity}</strong>.
            </span>
          </label>

          {error && <p className="text-xs font-medium text-red-600">{error}</p>}
        </form>
      )}
    </div>
  );
}
