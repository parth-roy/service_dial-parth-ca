"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

export interface SitemapCityItem {
  slug: string;
  name: string;
  state: string;
  stateSlug: string;
  tier: 1 | 2;
  indexable: boolean;
}

export interface SitemapDirectoryClientProps {
  cities: SitemapCityItem[];
  states: { slug: string; name: string }[];
}

export default function SitemapDirectoryClient({
  cities,
  states,
}: SitemapDirectoryClientProps) {
  const [query, setQuery] = useState("");
  const [selectedState, setSelectedState] = useState("all");

  const filteredCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cities.filter((c) => {
      if (!c.indexable) return false;
      if (selectedState !== "all" && c.stateSlug !== selectedState) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q)
      );
    });
  }, [cities, query, selectedState]);

  return (
    <div className="space-y-8">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-6">
          <label
            htmlFor="sitemap-city-search"
            className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
          >
            Search Pan-India Commercial Hub
          </label>
          <input
            id="sitemap-city-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., Kolkata, Coimbatore, Chennai, Hyderabad, Peenya..."
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-[#b80f68] focus:bg-white"
          />
        </div>
        <div className="md:col-span-4">
          <label
            htmlFor="sitemap-state-filter"
            className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
          >
            Filter by State
          </label>
          <select
            id="sitemap-state-filter"
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-[#b80f68] focus:bg-white"
          >
            <option value="all">All Covered States ({states.length})</option>
            {states.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2 text-xs text-slate-600 font-semibold text-right">
          Showing {filteredCities.length} Hubs
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCities.map((city) => (
          <div
            key={city.slug}
            className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-outfit font-bold text-slate-900 text-base">
                  {city.name}
                </h3>
                <span className="text-xs text-slate-500">{city.state}</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-mono font-bold text-slate-600">
                Tier {city.tier}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              <Link
                href={`/services/taxation-and-gst/${city.slug}`}
                className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 hover:border-[#b80f68] hover:text-[#b80f68] font-medium text-slate-700"
              >
                GST &amp; Tax
              </Link>
              <Link
                href={`/services/finance-and-audit/${city.slug}`}
                className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 hover:border-[#b80f68] hover:text-[#b80f68] font-medium text-slate-700"
              >
                Accounts &amp; Audit
              </Link>
              <Link
                href={`/services/hrms-and-payroll/${city.slug}`}
                className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 hover:border-[#b80f68] hover:text-[#b80f68] font-medium text-slate-700"
              >
                Payroll
              </Link>
              <Link
                href={`/services/compliance-services/${city.slug}`}
                className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 hover:border-[#b80f68] hover:text-[#b80f68] font-medium text-slate-700"
              >
                Compliance
              </Link>
              <Link
                href={`/filings/itr-filing/${city.slug}`}
                className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 hover:border-[#0284c7] hover:text-[#0284c7] font-medium text-slate-700"
              >
                ITR Filing
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
