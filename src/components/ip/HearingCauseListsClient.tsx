"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface CauseListItem {
  hearingId: string;
  office: string;
  officeName: string;
  applicationNumber: string;
  markName: string;
  hearingDate: string;
  timeSlot: string;
  hearingOfficer: string;
  mode: string;
  status: string;
  objectionGround: string;
}

const REGISTRY_OFFICES = [
  { id: "", label: "All Benches" },
  { id: "mumbai", label: "Mumbai" },
  { id: "new-delhi", label: "New Delhi" },
  { id: "chennai", label: "Chennai" },
  { id: "kolkata", label: "Kolkata" },
  { id: "ahmedabad", label: "Ahmedabad" },
];

export default function HearingCauseListsClient() {
  const [office, setOffice] = useState("");
  const [appNumber, setAppNumber] = useState("");
  const [items, setItems] = useState<CauseListItem[]>([]);
  const [officialPortalSource, setOfficialPortalSource] = useState(
    "https://ipindia.gov.in/trade-marks-track-proceedings-hearing-cause-lists-trade-marks-show-cause-list.htm"
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCauseLists = async (selectedOffice: string, queryApp: string) => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (selectedOffice) params.set("office", selectedOffice);
      if (queryApp.trim()) params.set("applicationNumber", queryApp.trim());
      const res = await fetch(`/api/ip-tools/cause-lists?${params.toString()}`);
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error || "Unable to fetch hearing cause lists right now.");
        setItems([]);
      } else {
        setItems(json.data || []);
        if (json.officialPortalSource) {
          setOfficialPortalSource(json.officialPortalSource);
        }
      }
    } catch {
      setError("Network error while querying cause lists. Please check the official IP India portal link below.");
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/ip-tools/cause-lists")
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (!active) return;
        if (!ok || !json.success) {
          setError(json.error || "Unable to fetch hearing cause lists right now.");
          setItems([]);
        } else {
          setItems(json.data || []);
          if (json.officialPortalSource) {
            setOfficialPortalSource(json.officialPortalSource);
          }
        }
      })
      .catch(() => {
        if (!active) return;
        setError("Network error while querying cause lists. Please check the official IP India portal link below.");
        setItems([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCauseLists(office, appNumber);
  };

  return (
    <div className="space-y-8">
      <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3">
        <span className="text-amber-700 font-bold text-base leading-none mt-0.5">i</span>
        <div className="text-sm text-amber-900 leading-relaxed">
          <span className="font-bold">Transparency Note:</span> Daily Trade Marks Registry Show-Cause &amp; TLA hearing benches are published directly by CGPDTM on IP India. Use the filter below to preview bench schedule formats or{" "}
          <a
            href={officialPortalSource}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline inline-flex items-center gap-1 hover:text-sd-pink"
          >
            open the Official IP India Cause List Portal ↗
          </a>{" "}
          for live daily PDF cause lists.
        </div>
      </div>

      {/* Filter Bar */}
      <form
        onSubmit={handleSearch}
        className="bg-white border border-sd-border rounded-2xl p-5 sm:p-6 shadow-sm space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5">
            <label
              htmlFor="cause-office"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              Registry Bench
            </label>
            <select
              id="cause-office"
              value={office}
              onChange={(e) => {
                const next = e.target.value;
                setOffice(next);
                fetchCauseLists(next, appNumber);
              }}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-slate-900 focus:outline-none focus:border-sd-pink focus:bg-white"
            >
              {REGISTRY_OFFICES.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-5">
            <label
              htmlFor="cause-app-num"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              Application Number (Optional)
            </label>
            <input
              id="cause-app-num"
              type="text"
              value={appNumber}
              onChange={(e) => setAppNumber(e.target.value)}
              placeholder="e.g., 5849201"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:border-sd-pink focus:bg-white"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-sd-pink text-white text-sm font-bold transition-colors"
            >
              Filter Bench
            </button>
          </div>
        </div>
      </form>

      {/* Results */}
      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white border border-sd-border rounded-2xl p-10 text-center text-sm text-slate-500">
          Loading cause list schedule format...
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white border border-sd-border rounded-2xl p-8 text-center space-y-3">
          <p className="text-base font-bold text-slate-900">
            No sample bench rows matched your filter.
          </p>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            For live daily hearings in Kolkata, Ahmedabad, Mumbai, Delhi, or Chennai, check the official CGPDTM portal or share your TM application number for an attorney cause-list check.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <a
              href={officialPortalSource}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-800 text-sm font-semibold hover:border-sd-pink hover:text-sd-pink inline-flex items-center gap-1.5"
            >
              Official IP India Portal ↗
            </a>
            <Link
              href="/contact?service=show-cause-hearing"
              className="px-4 py-2.5 rounded-xl bg-sd-pink text-white text-sm font-bold hover:opacity-90 inline-flex items-center gap-1.5"
            >
              Request Hearing Appearance →
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {items.map((item) => (
            <div
              key={item.hearingId}
              className="bg-white border border-sd-border rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 font-bold">
                    {item.officeName}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-pink-50 text-sd-pink font-mono font-bold">
                    App #{item.applicationNumber}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold">
                    {item.status} (Sample Format)
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {item.markName} — {item.objectionGround}
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                  <span>{item.hearingDate} · {item.timeSlot}</span>
                  <span>·</span>
                  <span>{item.hearingOfficer}</span>
                  <span>·</span>
                  <span className="text-sky-700 font-medium">{item.mode}</span>
                </div>
              </div>

              <div className="shrink-0 flex flex-wrap gap-2.5">
                <Link
                  href={`/contact?service=show-cause-hearing`}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-sd-pink text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                >
                  Brief Counsel →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
