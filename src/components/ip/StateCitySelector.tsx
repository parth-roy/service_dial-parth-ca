"use client";

import React, { useState } from "react";
import Link from "next/link";

interface CityItem {
  name: string;
  slug: string;
}

interface StateCitySelectorProps {
  stateName: string;
  stateSlug: string;
  intent: string;
  intentTitle: string;
  registryOffice: string;
  cities: CityItem[];
}

export default function StateCitySelector({
  stateName,
  stateSlug,
  intent,
  intentTitle,
  registryOffice,
  cities,
}: StateCitySelectorProps) {
  const [selectedCity, setSelectedCity] = useState<CityItem | null>(
    cities.length > 0 ? cities[0] : null
  );

  if (!cities || cities.length === 0) return null;

  const activeCity = selectedCity ?? cities[0];
  const contactHref = `/contact?service=${encodeURIComponent(
    `trademark-${intent}`
  )}&city=${encodeURIComponent(`${activeCity.name}, ${stateName}`)}`;

  return (
    <section className="mt-8 bg-white border border-sd-border rounded-2xl p-6 sm:p-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Commercial Centers &amp; Industrial Hubs in {stateName}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Select your city below to view the assigned Trade Marks Registry jurisdiction and start your {intentTitle.toLowerCase()} filing directly without leaving this page.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-xs font-semibold text-slate-700 shrink-0">
          <span>{registryOffice} Bench</span>
        </div>
      </div>

      {/* Interactive non-link city selector buttons */}
      <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label={`Cities in ${stateName}`}>
        {cities.map((city) => {
          const isSelected = activeCity.slug === city.slug;
          return (
            <button
              key={city.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCity(city)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all inline-flex items-center gap-1.5 ${
                isSelected
                  ? "bg-sd-pink text-white border-sd-pink shadow-sm"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:border-sd-pink hover:text-sd-pink"
              }`}
            >
              <span>{city.name}</span>
            </button>
          );
        })}
      </div>

      {/* Selected City Filing Card */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-bold uppercase tracking-wider text-sd-pink">
            {activeCity.name}, {stateName} · {registryOffice} Jurisdiction
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            {intentTitle} Support for {activeCity.name} Businesses
          </h3>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            Filings from <span className="font-semibold text-slate-800">{activeCity.name}</span> are processed 100% online via the CGPDTM e-filing portal under the{" "}
            <span className="font-semibold text-slate-800">{registryOffice} Registry</span> — with central TM attorney review, class verification, and zero physical visits required.
          </p>
        </div>
        <div className="shrink-0 flex flex-wrap items-center gap-3">
          <Link
            href={contactHref}
            className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-sd-pink text-white text-xs sm:text-sm font-bold transition-colors inline-flex items-center gap-2"
          >
            <span>Consult for {activeCity.name} →</span>
          </Link>
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        All {cities.length} {stateName} hubs ({stateSlug}) are served centrally under the {registryOffice} bench via e-TM Filing and virtual hearing representation.
      </p>
    </section>
  );
}
