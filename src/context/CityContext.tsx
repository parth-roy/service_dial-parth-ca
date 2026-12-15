"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from "react";
import { usePathname } from "next/navigation";
import { CITIES_DATA, STATES_DATA, type CityData } from "@/data/locations";

export const CITY_ALIASES: Record<string, string> = {
  bangalore: "bengaluru",
  calcutta: "kolkata",
  bombay: "mumbai",
  madras: "chennai",
  gurgaon: "gurugram",
  barrackpur: "barrackpore",
  "new-delhi": "delhi",
  poona: "pune",
  cochin: "kochi",
  vizag: "visakhapatnam",
  mysore: "mysuru",
  aurangabad: "chhatrapati-sambhajinagar",
};

const DEFAULT_CITY: CityData = CITIES_DATA.kolkata || Object.values(CITIES_DATA)[0];
const STORAGE_KEY = "sd_selected_city";

interface CityContextValue {
  currentCity: CityData;
  setCityBySlug: (slug: string) => void;
}

const CityContext = createContext<CityContextValue>({
  currentCity: DEFAULT_CITY,
  setCityBySlug: () => {},
});

export function resolveCitySlug(raw: string | undefined | null): CityData | null {
  if (!raw) return null;
  const normalized = raw.toLowerCase().trim();
  const canonicalSlug = CITY_ALIASES[normalized] || normalized;
  return CITIES_DATA[canonicalSlug] || null;
}

export function extractCityFromPathname(pathname: string | null): CityData | null {
  if (!pathname) return null;
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return null;

  // /services/[pillar]/[city] or /filings/[intent]/[city]
  if ((parts[0] === "services" || parts[0] === "filings") && parts.length >= 3) {
    const match = resolveCitySlug(parts[2]);
    if (match) return match;
  }

  // /locations/[state]
  if (parts[0] === "locations" && parts[1]) {
    const state = STATES_DATA[parts[1].toLowerCase()];
    if (state && state.cities.length > 0) {
      const hub = resolveCitySlug(state.cities[0]);
      if (hub) return hub;
    }
  }

  return null;
}

export function CityProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [manualCitySlug, setManualCitySlug] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && resolveCitySlug(saved)) {
        queueMicrotask(() => setManualCitySlug(saved));
      }
    } catch {
      // Ignore storage access restriction
    }
  }, []);

  const setCityBySlug = useCallback((slug: string) => {
    const found = resolveCitySlug(slug);
    if (!found) return;
    setManualCitySlug(found.slug);
    try {
      window.localStorage.setItem(STORAGE_KEY, found.slug);
    } catch {
      // Ignore storage write error
    }
  }, []);

  const currentCity = useMemo(() => {
    const urlCity = extractCityFromPathname(pathname);
    if (urlCity) return urlCity;
    const savedCity = resolveCitySlug(manualCitySlug);
    if (savedCity) return savedCity;
    return DEFAULT_CITY;
  }, [pathname, manualCitySlug]);

  const value = useMemo(
    () => ({ currentCity, setCityBySlug }),
    [currentCity, setCityBySlug]
  );

  return <CityContext.Provider value={value}>{children}</CityContext.Provider>;
}

export function useCity(): CityContextValue {
  return useContext(CityContext);
}
