"use client";

import React, { useMemo, useState } from "react";
import CalculatorQuickLeadForm from "@/components/calculator/CalculatorQuickLeadForm";

export default function PropertyTds26qbClient() {
  const [consideration, setConsideration] = useState(8500000);
  const [stampDutyValue, setStampDutyValue] = useState(8500000);
  const [buyersCount, setBuyersCount] = useState(1);
  const [sellersCount, setSellersCount] = useState(1);
  const [isSellerNri, setIsSellerNri] = useState(false);
  const [lateDays, setLateDays] = useState(0);

  const calc = useMemo(() => {
    const taxableValue = Math.max(consideration, stampDutyValue);
    const isExemptUnder50L = !isSellerNri && taxableValue < 5000000;
    const tdsAmount = isSellerNri
      ? Math.round(taxableValue * 0.1495) // Illustrative 12.5% + surcharge/cess LTCG estimate without LDC
      : isExemptUnder50L
      ? 0
      : Math.round(taxableValue * 0.01);

    const formPairs = buyersCount * sellersCount;
    const perPairTds = formPairs > 0 ? Math.round(tdsAmount / formPairs) : 0;
    const lateFee234E = isExemptUnder50L
      ? 0
      : Math.min(tdsAmount, lateDays * 200 * formPairs);
    const lateMonths = lateDays > 0 ? Math.ceil(lateDays / 30) : 0;
    const interest201 = isExemptUnder50L
      ? 0
      : Math.round(tdsAmount * 0.01 * lateMonths);

    return {
      taxableValue,
      isExemptUnder50L,
      tdsAmount,
      formPairs,
      perPairTds,
      lateFee234E,
      interest201,
    };
  }, [consideration, stampDutyValue, buyersCount, sellersCount, isSellerNri, lateDays]);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-7 space-y-5">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#b80f68]">
          Section 194-IA &amp; Section 195 Estimator
        </span>
        <h2 className="font-outfit text-2xl font-bold text-slate-900">
          Enter Property Value &amp; Buyer / Seller Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Sale Consideration (₹)
            </label>
            <input
              type="number"
              min={0}
              step={100000}
              value={consideration}
              onChange={(e) => setConsideration(Math.max(0, Number(e.target.value) || 0))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Stamp Duty / Circle Value (₹)
            </label>
            <input
              type="number"
              min={0}
              step={100000}
              value={stampDutyValue}
              onChange={(e) => setStampDutyValue(Math.max(0, Number(e.target.value) || 0))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Number of Joint Buyers
            </label>
            <input
              type="number"
              min={1}
              max={6}
              value={buyersCount}
              onChange={(e) => setBuyersCount(Math.max(1, Number(e.target.value) || 1))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Number of Joint Sellers
            </label>
            <input
              type="number"
              min={1}
              max={6}
              value={sellersCount}
              onChange={(e) => setSellersCount(Math.max(1, Number(e.target.value) || 1))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Delay Beyond 30-Day Cutoff (Days Late, if applicable)
          </label>
          <input
            type="number"
            min={0}
            value={lateDays}
            onChange={(e) => setLateDays(Math.max(0, Number(e.target.value) || 0))}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-sm"
          />
        </div>

        <label className="flex items-center gap-3 p-4 rounded-2xl border border-amber-200 bg-amber-50/70 cursor-pointer text-xs sm:text-sm font-semibold text-amber-950">
          <input
            type="checkbox"
            checked={isSellerNri}
            onChange={(e) => setIsSellerNri(e.target.checked)}
            className="accent-[#b80f68] w-4 h-4"
          />
          <span>Seller is an NRI (Non-Resident Indian — Triggers Sec 195 &amp; Form 27Q instead of 26QB!)</span>
        </label>
      </div>

      <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-5">
        <h3 className="font-outfit text-sm font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-2">
          Form {isSellerNri ? "27Q (NRI TAN Required)" : "26QB Summary"}
        </h3>

        {isSellerNri ? (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 leading-relaxed">
            <strong>Warning:</strong> Do NOT file Form 26QB for an NRI seller. Buyer must obtain a TAN and file Form 27Q under Section 195 (or apply for a Section 197 Lower Deduction Certificate to avoid excess tax blocking).
          </div>
        ) : calc.isExemptUnder50L ? (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
            Combined value (₹{calc.taxableValue.toLocaleString("en-IN")}) is below ₹50 Lakhs — Section 194-IA 1% TDS does not apply for a Resident seller.
          </div>
        ) : null}

        <div className="space-y-2.5 text-xs sm:text-sm">
          <div className="flex justify-between">
            <span className="text-slate-600">Applicable Base Value (Higher of Sale/Stamp):</span>
            <strong className="font-mono">₹{calc.taxableValue.toLocaleString("en-IN")}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Total Forms Required (Buyers × Sellers):</span>
            <strong className="font-mono">{calc.formPairs} challans</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Estimated Total TDS:</span>
            <strong className="font-mono text-[#b80f68]">
              ₹{calc.tdsAmount.toLocaleString("en-IN")}
            </strong>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">TDS Per Challan Pair:</span>
            <strong className="font-mono">₹{calc.perPairTds.toLocaleString("en-IN")}</strong>
          </div>
          {lateDays > 0 && !calc.isExemptUnder50L && (
            <div className="flex justify-between text-rose-700 font-semibold">
              <span>Est. 234E Fee + 201(1A) Interest:</span>
              <span className="font-mono">
                ₹{(calc.lateFee234E + calc.interest201).toLocaleString("en-IN")}
              </span>
            </div>
          )}
        </div>

        <CalculatorQuickLeadForm
          service="Form 26QB Property TDS Filing"
          heading={`File ${calc.formPairs} Form ${isSellerNri ? "27Q" : "26QB"} Challan(s) With CA Desk`}
          ctaLabel="Start Same-Day 26QB Filing"
          contextSummary={`26QB Calculator — Base ₹${calc.taxableValue} | Pairs: ${calc.formPairs} | NRI: ${isSellerNri} | Est TDS: ₹${calc.tdsAmount}`}
          analyticsChannel="property_26qb_calculator"
          variant="light"
          analyticsMeta={{ taxable_value: calc.taxableValue, form_pairs: calc.formPairs }}
        />
      </div>
    </div>
  );
}
