"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import type { NiceClassEntry } from "@/data/niceClasses";

interface ClassFinderClientProps {
  classes: NiceClassEntry[];
}

const POPULAR_SHORTCUTS = [
  { label: "Packaged Drinking Water (Class 32)", query: "packaged drinking water" },
  { label: "Spices, Tea & Food (Class 30)", query: "spices" },
  { label: "SaaS & IT Software (Class 42)", query: "SaaS" },
  { label: "Clothing & Footwear (Class 25)", query: "clothing" },
  { label: "E-Commerce & Retail (Class 35)", query: "e-commerce" },
  { label: "Cloud Kitchen & Cafe (Class 43)", query: "restaurant" },
];

export default function ClassFinderClient({ classes }: ClassFinderClientProps) {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<"ALL" | "Goods" | "Services">("ALL");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return classes.filter((item) => {
      if (filterType !== "ALL" && item.type !== filterType) return false;
      if (!q) return true;
      const haystack = [
        `class ${item.classNumber}`,
        item.classNumber.toString(),
        item.shortTitle,
        item.description,
        ...item.examples,
        ...item.industryTags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [classes, search, filterType]);

  return (
    <div className="space-y-8">
      {/* Search & Category Bar */}
      <div className="bg-white border border-sd-border rounded-2xl p-6 shadow-sm space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7">
            <label htmlFor="nice-class-search" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
              Search by Product, Service, or Class Number (1–45)
            </label>
            <input
              id="nice-class-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Try: packaged water, spices, clothing, SaaS software, bakery, restaurant, cosmetics..."
              className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/70 text-sm text-slate-900 placeholder-slate-400 focus:border-[#b80f68] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#b80f68]/20"
            />
          </div>

          <div className="lg:col-span-5">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
              Filter Scope
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(["ALL", "Goods", "Services"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilterType(tab)}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    filterType === tab
                      ? "bg-[#b80f68] text-white border-[#b80f68] shadow-xs"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {tab === "ALL" ? "All (45)" : tab === "Goods" ? "Goods (1–34)" : "Services (35–45)"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Common Lookup Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mr-1">
            Popular Searches:
          </span>
          {POPULAR_SHORTCUTS.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={() => {
                setSearch(chip.query);
                setFilterType("ALL");
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#b80f68]/10 hover:text-[#b80f68] text-slate-700 text-xs font-medium transition-colors cursor-pointer"
            >
              {chip.label}
            </button>
          ))}
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100 cursor-pointer"
            >
              Clear Filter ×
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
        <span>
          Showing <strong className="text-slate-900">{filtered.length}</strong> of 45 Nice Classification Classes
        </span>
        <Link
          href="/ip-services/tools/fee-calculator"
          className="font-bold text-[#b80f68] hover:underline"
        >
          Calculate Single &amp; Multi-Class TM-A Fees →
        </Link>
      </div>

      {/* Class Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-sd-border rounded-2xl p-8 text-center">
          <h3 className="text-lg font-bold text-slate-900 mb-2">
            No exact match for &ldquo;{search}&rdquo;
          </h3>
          <p className="text-sm text-slate-600 max-w-xl mx-auto mb-5">
            Many hybrid D2C, FMCG, or tech businesses require multi-class filings (for example, Class 9 + Class 42 + Class 35 for apps/e-commerce). Request a product-specific class review from our IP desk.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setSearch("")}
              className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Show All 45 Classes
            </button>
            <Link
              href="/contact?service=trademark"
              className="px-4 py-2 rounded-xl bg-[#b80f68] text-white text-xs font-bold hover:opacity-95"
            >
              Ask for Class Verification →
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <Link
              key={item.classNumber}
              href={`/ip-services/trademarks/class/${item.classNumber}`}
              className="bg-white border border-sd-border hover:border-[#b80f68]/50 rounded-2xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#b80f68] text-white text-xs font-bold font-mono">
                    Class {item.classNumber}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                      item.type === "Goods"
                        ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                        : "bg-sky-50 text-sky-800 border-sky-200"
                    }`}
                  >
                    {item.type}
                  </span>
                </div>

                <h2 className="text-base font-bold text-slate-900 group-hover:text-[#b80f68] transition-colors mb-1.5">
                  {item.shortTitle}
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-3">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {item.examples.slice(0, 4).map((ex) => (
                    <span
                      key={ex}
                      className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px]"
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#b80f68]">
                <span>View Class {item.classNumber} Guide &amp; Fees</span>
                <span className="group-hover:translate-x-0.5 transition-transform">→</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
