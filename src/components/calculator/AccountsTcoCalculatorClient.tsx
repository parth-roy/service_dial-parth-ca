"use client";

import React, { useMemo, useState } from "react";
import CalculatorQuickLeadForm from "@/components/calculator/CalculatorQuickLeadForm";

export default function AccountsTcoCalculatorClient() {
  const [monthlyVouchers, setMonthlyVouchers] = useState(400);
  const [accountantHeadcount, setAccountantHeadcount] = useState(2);
  const [avgSalaryPerAccountant, setAvgSalaryPerAccountant] = useState(32000);
  const [includeGstTdsRetainer, setIncludeGstTdsRetainer] = useState(true);

  const calc = useMemo(() => {
    const monthlySalary = accountantHeadcount * avgSalaryPerAccountant;
    const employerStatutory = Math.round(monthlySalary * 0.16); // EPF, bonus/gratuity accrual
    const softwareAndInfra = accountantHeadcount * 4500 + 2500; // ERP seats, desk, leave backfill
    const externalCaReview = includeGstTdsRetainer ? 18000 : 10000;
    const inHouseMonthlyTotal = monthlySalary + employerStatutory + softwareAndInfra + externalCaReview;

    // Fractional Outsourced Pod scaled by monthly transaction volume + GST/TDS scope
    const basePod =
      monthlyVouchers <= 250
        ? 16500
        : monthlyVouchers <= 600
        ? 26500
        : monthlyVouchers <= 1200
        ? 38500
        : 54000;
    const gstTdsAddon = includeGstTdsRetainer ? 6500 : 0;
    const outsourcedMonthlyTotal = basePod + gstTdsAddon;

    const monthlySavings = Math.max(0, inHouseMonthlyTotal - outsourcedMonthlyTotal);
    const annualSavings = monthlySavings * 12;
    const savingsPct =
      inHouseMonthlyTotal > 0 ? Math.round((monthlySavings / inHouseMonthlyTotal) * 100) : 0;

    return {
      monthlySalary,
      employerStatutory,
      softwareAndInfra,
      externalCaReview,
      inHouseMonthlyTotal,
      outsourcedMonthlyTotal,
      monthlySavings,
      annualSavings,
      savingsPct,
    };
  }, [monthlyVouchers, accountantHeadcount, avgSalaryPerAccountant, includeGstTdsRetainer]);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-7 space-y-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#b80f68]">
            Interactive Cost &amp; TCO Modeler
          </span>
          <h2 className="font-outfit text-2xl font-bold text-slate-900 mt-1">
            Configure Your Current Accounts Setup
          </h2>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
              <span>Monthly Invoices / Bank Entries</span>
              <span className="font-mono text-[#b80f68]">{monthlyVouchers} entries/mo</span>
            </div>
            <input
              type="range"
              min={100}
              max={2000}
              step={50}
              value={monthlyVouchers}
              onChange={(e) => setMonthlyVouchers(Number(e.target.value))}
              className="w-full accent-[#b80f68]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
              <span>In-House Accounting Staff Needed</span>
              <span className="font-mono text-[#b80f68]">{accountantHeadcount} Staff</span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              step={1}
              value={accountantHeadcount}
              onChange={(e) => setAccountantHeadcount(Number(e.target.value))}
              className="w-full accent-[#b80f68]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
              <span>Average Monthly Salary per Accountant</span>
              <span className="font-mono text-[#b80f68]">
                ₹{avgSalaryPerAccountant.toLocaleString("en-IN")}
              </span>
            </div>
            <input
              type="range"
              min={18000}
              max={75000}
              step={2000}
              value={avgSalaryPerAccountant}
              onChange={(e) => setAvgSalaryPerAccountant(Number(e.target.value))}
              className="w-full accent-[#b80f68]"
            />
          </div>

          <label className="flex items-center gap-3 p-4 rounded-2xl border border-slate-200 bg-slate-50 cursor-pointer text-xs sm:text-sm font-medium text-slate-800">
            <input
              type="checkbox"
              checked={includeGstTdsRetainer}
              onChange={(e) => setIncludeGstTdsRetainer(e.target.checked)}
              className="accent-[#b80f68] w-4 h-4"
            />
            <span>Include Monthly GSTR-1/3B/2B Reconciliation &amp; Challan 281 TDS Filings</span>
          </label>
        </div>
      </div>

      <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-5">
        <h3 className="font-outfit text-sm font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-2">
          Monthly &amp; Annual Comparison
        </h3>

        <div className="space-y-2.5 text-xs sm:text-sm">
          <div className="flex justify-between text-slate-600">
            <span>In-House Payroll + Statutory Overheads:</span>
            <strong className="font-mono text-slate-900">
              ₹{(calc.monthlySalary + calc.employerStatutory).toLocaleString("en-IN")}
            </strong>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Seat Infra, Leave Backfill &amp; External CA:</span>
            <strong className="font-mono text-slate-900">
              ₹{(calc.softwareAndInfra + calc.externalCaReview).toLocaleString("en-IN")}
            </strong>
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-200 font-bold text-slate-900">
            <span>Estimated In-House Monthly TCO:</span>
            <span className="font-mono">₹{calc.inHouseMonthlyTotal.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between font-bold text-[#b80f68]">
            <span>Service Dial Managed Accounts Pod:</span>
            <span className="font-mono">₹{calc.outsourcedMonthlyTotal.toLocaleString("en-IN")}</span>
          </div>
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase text-emerald-800 block">
                Projected Annual Savings ({calc.savingsPct}%)
              </span>
              <strong className="text-xl font-black font-mono text-emerald-700">
                ₹{calc.annualSavings.toLocaleString("en-IN")} / yr
              </strong>
            </div>
          </div>
        </div>

        <CalculatorQuickLeadForm
          service="Outsourced Accounts Department"
          heading="Lock In Custom Accounts Pod Proposal"
          ctaLabel={`Get Proposal (Save ₹${calc.annualSavings.toLocaleString("en-IN")}/yr)`}
          contextSummary={`Accounts TCO Calculator — ${monthlyVouchers} vouchers/mo | In-House Est: ₹${calc.inHouseMonthlyTotal} | ServiceDial Est: ₹${calc.outsourcedMonthlyTotal} | Savings: ₹${calc.annualSavings}/yr`}
          analyticsChannel="accounts_tco_calculator"
          variant="light"
          analyticsMeta={{ monthly_vouchers: monthlyVouchers, annual_savings: calc.annualSavings }}
        />
      </div>
    </div>
  );
}
