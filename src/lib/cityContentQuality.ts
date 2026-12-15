import { getGeoStatutoryProfile } from "../data/geoStatutoryDictionary";
import { CITIES_DATA } from "../data/locations";

/**
 * Tier-1 commercial & industrial hubs approved for full 2-tier (City x Pillar)
 * and B2C Express Filings indexation + XML sitemaps.
 */
export const TIER_1_INDEXABLE_CITIES: ReadonlySet<string> = new Set([
  "bengaluru",
  "mumbai",
  "pune",
  "hyderabad",
  "delhi",
  "gurugram",
  "noida",
  "greater-noida",
  "chennai",
  "ahmedabad",
  "kolkata",
  "salt-lake-sector-v",
  "peenya",
  "whitefield",
  "bommasandra-jigani",
  "chakan-talegaon",
  "bhosari-pcmc",
  "ttc-navi-mumbai",
  "sriperumbudur-oragadam",
  "ambattur",
  "sanand",
  "imt-manesar",
]);

/**
 * Tier-2 established district, industrial estate & commercial capitals with verified
 * 8-vector statutory profiles in geoStatutoryDictionary.ts.
 */
export const TIER_2_INDEXABLE_CITIES: ReadonlySet<string> = new Set([
  "barrackpore",
  "howrah-dankuni",
  "coimbatore",
  "jaipur",
  "indore",
  "vadodara",
  "kochi",
  "visakhapatnam",
  "surat",
  "bhubaneswar",
  "nagpur",
  "chandigarh",
  "bidadi",
  "mysuru",
  "taloja",
  "chhatrapati-sambhajinagar",
  "hosur",
  "tiruppur",
  "changodar",
  "dahej-bharuch",
  "morbi",
  "savli-vadodara",
  "kalinganagar",
  "jharsuguda",
  "paradeep-port",
  "rourkela",
  "bhiwadi-neemrana",
  "pithampur",
  "ludhiana",
]);

export function isCityIndexable(citySlug: string): boolean {
  const normalized = citySlug.toLowerCase().trim();
  if (!CITIES_DATA[normalized]) return false;
  const hasGeoVectors = Boolean(getGeoStatutoryProfile(normalized));
  if (!hasGeoVectors) return false;
  return TIER_1_INDEXABLE_CITIES.has(normalized) || TIER_2_INDEXABLE_CITIES.has(normalized);
}

export function isThreeTierComboIndexable(citySlug: string): boolean {
  return TIER_1_INDEXABLE_CITIES.has(citySlug.toLowerCase().trim());
}

/**
 * Anti-AI-Slop phrase guard (adapted from ACS content quality engine)
 */
export const BANNED_AI_SLOP_PHRASES = [
  "in today's fast-paced",
  "look no further",
  "leading provider committed to excellence",
  "seamless experience",
  "unlock the power",
  "one-stop destination",
  "world-class solutions",
  "unparalleled service",
] as const;

export function findAiSlopMatches(text: string): string[] {
  const lower = text.toLowerCase();
  return BANNED_AI_SLOP_PHRASES.filter((phrase) => lower.includes(phrase));
}
