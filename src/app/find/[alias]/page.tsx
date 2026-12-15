import { notFound, permanentRedirect } from "next/navigation";
import { CITIES_DATA, STATES_DATA } from "@/data/locations";
import { CITY_ALIASES } from "@/context/CityContext";

export const dynamicParams = true;

/**
 * Vernacular & B2B/B2C Shorthand Alias Consolidator (308 Permanent Redirects)
 * Adapted from ACS `/manpower/[combo]` pattern.
 * Consolidates queries like `/find/gst-consultant-in-pune` or `/find/ca-firm-kolkata`
 * cleanly into canonical Service × City or Express Filing URLs with zero cannibalization.
 */
const SERVICE_PREFIX_MAP: { prefixes: string[]; targetBase: string; isB2c?: boolean }[] = [
  {
    prefixes: ["gst-consultant", "gst-registration", "gst-filing", "gst-notice", "tax-audit", "tax-consultant", "roc-filing"],
    targetBase: "/services/taxation-and-gst",
  },
  {
    prefixes: ["ca-firm", "accounts-outsourcing", "accountant-outsourcing", "bookkeeping", "tally-accounting", "virtual-cfo", "internal-audit"],
    targetBase: "/services/finance-and-audit",
  },
  {
    prefixes: ["payroll-company", "payroll-outsourcing", "payroll-software", "hrms-payroll", "salary-outsourcing"],
    targetBase: "/services/hrms-and-payroll",
  },
  {
    prefixes: ["compliance-consultant", "labour-law-consultant", "factory-license", "clra-license", "shop-act"],
    targetBase: "/services/compliance-services",
  },
  {
    prefixes: ["staffing-agency", "manpower-agency", "contract-staffing", "recruitment-agency"],
    targetBase: "/services/staffing-and-recruitment",
  },
  {
    prefixes: ["itr-filing", "income-tax-return"],
    targetBase: "/filings/itr-filing",
    isB2c: true,
  },
  {
    prefixes: ["property-tds", "form-26qb", "26qb-tds"],
    targetBase: "/filings/form-26qb-property-tds",
    isB2c: true,
  },
  {
    prefixes: ["vpob-gst", "ecommerce-gst"],
    targetBase: "/filings/ecommerce-gst-vpob",
    isB2c: true,
  },
];

interface PageProps {
  params: Promise<{ alias: string }>;
}

export default async function ShorthandAliasRedirectPage({ params }: PageProps) {
  const { alias } = await params;
  const clean = alias.toLowerCase().trim();

  // Direct trademark state aliases: /find/trademark-registration-[state]
  if (clean.startsWith("trademark-registration-in-") || clean.startsWith("trademark-registration-")) {
    const rawState = clean
      .replace(/^trademark-registration-in-/, "")
      .replace(/^trademark-registration-/, "");
    if (STATES_DATA[rawState]) {
      permanentRedirect(`/ip-services/trademarks/registration/${rawState}`);
    }
    permanentRedirect("/ip-services");
  }

  for (const group of SERVICE_PREFIX_MAP) {
    for (const prefix of group.prefixes) {
      const inPrefix = `${prefix}-in-`;
      const dashPrefix = `${prefix}-`;
      let rawCity = "";

      if (clean.startsWith(inPrefix)) {
        rawCity = clean.slice(inPrefix.length);
      } else if (clean.startsWith(dashPrefix)) {
        rawCity = clean.slice(dashPrefix.length);
      } else if (clean === prefix) {
        permanentRedirect(group.targetBase);
      }

      if (rawCity) {
        const canonicalCity = CITY_ALIASES[rawCity] || rawCity;
        if (CITIES_DATA[canonicalCity]) {
          permanentRedirect(`${group.targetBase}/${canonicalCity}`);
        }
        permanentRedirect(group.targetBase);
      }
    }
  }

  notFound();
}
