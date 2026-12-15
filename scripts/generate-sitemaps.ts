import fs from "node:fs/promises";
import path from "node:path";
import { CITIES_DATA, STATES_DATA } from "../src/data/locations";
import { SERVICES_CATALOG } from "../src/data/services";
import { SUBSERVICES_CATALOG } from "../src/data/subservices";
import { CASE_STUDIES_DATA } from "../src/data/case-studies";
import { B2C_FILINGS_CATALOG } from "../src/data/b2cFilings";
import { CFO_DESK_GUIDES } from "../src/data/cfoDeskGuides";
import { HUB_CLUSTERS } from "../src/data/hubClusters";
import { isCityIndexable } from "../src/lib/cityContentQuality";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const BASE_URL = "https://servicedialtm.com";
const RELEASE_DATE = "2026-12-14";

interface UrlEntry {
  loc: string;
  priority: string;
  changefreq?: string;
}

function buildUrlSetXml(entries: UrlEntry[]): string {
  const seen = new Set<string>();
  const unique = entries.filter((e) => {
    if (seen.has(e.loc)) return false;
    seen.add(e.loc);
    return true;
  });

  const body = unique
    .map(
      (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${RELEASE_DATE}</lastmod>
    <changefreq>${e.changefreq || "weekly"}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>`;
}

const RESOURCE_SLUGS = [
  "epfo-wage-ceiling-25000",
  "west-bengal-professional-tax-2026",
  "west-bengal-labour-welfare-fund",
  "new-employee-compensation-and-labor-codes-guide-2026-2027",
  "epfo-wage-ceiling-ctc-impact",
  "eps-account-10-cap-calculation-2083",
  "basic-salary-allowance-split-50-percent-wage-code",
  "form-iii-a-annual-returns-west-bengal-pt",
  "understanding-act-vi-1979-west-bengal-pt-slabs",
  "checklist-bi-annual-west-bengal-labour-welfare-fund",
  "deciphering-section-9-wblwf-act-employer-deduction-rules",
  "payroll-software-vs-managed-payroll-outsourcing-tco-pepm",
  "why-in-house-hrms-fails-new-labor-codes",
  "dpdp-act-section-8-third-party-staffing-payroll-data-compliance",
  "error-free-tds-salary-form-24q-e-filing-form-16",
  "structuring-bilateral-nda-accounts-payable-record-to-report-bpo",
  "sourcing-blue-collar-cxo-mandates-west-bengal-clra-guidelines",
  "enterprise-financial-risk-and-manpower-outsourcing-handbook",
  "west-bengal-labor-laws-professional-tax-and-welfare-remittances-directory",
];

async function main() {
  const coreUrls: UrlEntry[] = [
    { loc: BASE_URL, priority: "1.0", changefreq: "weekly" },
    { loc: `${BASE_URL}/about`, priority: "0.8", changefreq: "monthly" },
    { loc: `${BASE_URL}/contact`, priority: "0.8", changefreq: "monthly" },
    { loc: `${BASE_URL}/services`, priority: "0.95" },
    { loc: `${BASE_URL}/tools`, priority: "0.95" },
    { loc: `${BASE_URL}/tools/wb-professional-tax-calculator`, priority: "0.95" },
    { loc: `${BASE_URL}/tools/epfo-wage-ceiling-calculator`, priority: "0.95" },
    { loc: `${BASE_URL}/tools/msme-43bh-calculator`, priority: "0.95" },
    { loc: `${BASE_URL}/tools/accounts-department-tco-calculator`, priority: "0.95" },
    { loc: `${BASE_URL}/tools/property-tds-26qb-calculator`, priority: "0.95" },
    { loc: `${BASE_URL}/locations`, priority: "0.9" },
    { loc: `${BASE_URL}/case-studies`, priority: "0.9" },
    { loc: `${BASE_URL}/industries`, priority: "0.85" },
    { loc: `${BASE_URL}/industries/manufacturing-engineering`, priority: "0.85" },
    { loc: `${BASE_URL}/industries/it-ites-startups`, priority: "0.85" },
    { loc: `${BASE_URL}/industries/logistics-warehousing`, priority: "0.85" },
    { loc: `${BASE_URL}/industries/healthcare-pharma`, priority: "0.85" },
    { loc: `${BASE_URL}/resources`, priority: "0.9" },
    { loc: `${BASE_URL}/cfo-desk`, priority: "0.95" },
    { loc: `${BASE_URL}/lp/payroll-kolkata`, priority: "0.9" },
    { loc: `${BASE_URL}/sitemap`, priority: "0.7" },
    ...RESOURCE_SLUGS.map((s) => ({ loc: `${BASE_URL}/resources/${s}`, priority: "0.9" })),
    ...Object.keys(SERVICES_CATALOG).map((slug) => ({
      loc: `${BASE_URL}/services/${slug}`,
      priority: "0.95",
    })),
    ...Object.values(SUBSERVICES_CATALOG).map((sub) => ({
      loc: `${BASE_URL}/services/${sub.pillarSlug}/${sub.slug}`,
      priority: "0.95",
    })),
    ...Object.keys(CFO_DESK_GUIDES).map((slug) => ({
      loc: `${BASE_URL}/cfo-desk/${slug}`,
      priority: "0.9",
    })),
    ...Object.keys(CASE_STUDIES_DATA).map((slug) => ({
      loc: `${BASE_URL}/case-studies/${slug}`,
      priority: "0.85",
      changefreq: "monthly",
    })),
    ...Object.keys(STATES_DATA).map((slug) => ({
      loc: `${BASE_URL}/locations/${slug}`,
      priority: "0.8",
      changefreq: "monthly",
    })),
  ];

  const indexableCities = Object.values(CITIES_DATA).filter((c) => isCityIndexable(c.slug));

  const taxAccountsUrls: UrlEntry[] = [];
  for (const pillar of ["taxation-and-gst", "finance-and-audit"]) {
    for (const city of indexableCities) {
      taxAccountsUrls.push({
        loc: `${BASE_URL}/services/${pillar}/${city.slug}`,
        priority: city.tier === 1 ? "0.9" : "0.8",
      });
    }
  }

  const compliancePayrollUrls: UrlEntry[] = [];
  for (const pillar of ["compliance-services", "hrms-and-payroll", "staffing-and-recruitment"]) {
    for (const city of indexableCities) {
      compliancePayrollUrls.push({
        loc: `${BASE_URL}/services/${pillar}/${city.slug}`,
        priority: city.tier === 1 ? "0.9" : "0.8",
      });
    }
  }

  const b2cFilingsUrls: UrlEntry[] = [
    { loc: `${BASE_URL}/filings`, priority: "0.95" },
    ...Object.keys(B2C_FILINGS_CATALOG).map((intent) => ({
      loc: `${BASE_URL}/filings/${intent}`,
      priority: "0.95",
    })),
  ];
  const top20Cities = indexableCities.slice(0, 20);
  for (const intent of Object.keys(B2C_FILINGS_CATALOG)) {
    for (const city of top20Cities) {
      b2cFilingsUrls.push({
        loc: `${BASE_URL}/filings/${intent}/${city.slug}`,
        priority: "0.85",
      });
    }
  }

  const hubUrls: UrlEntry[] = [
    { loc: `${BASE_URL}/hubs`, priority: "0.9" },
    ...Object.keys(HUB_CLUSTERS).map((cluster) => ({
      loc: `${BASE_URL}/hubs/${cluster}`,
      priority: "0.9",
    })),
  ];

  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-core.xml"), buildUrlSetXml(coreUrls), "utf8");
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-tax-accounts.xml"), buildUrlSetXml(taxAccountsUrls), "utf8");
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-compliance-payroll.xml"), buildUrlSetXml(compliancePayrollUrls), "utf8");
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-b2c-filings.xml"), buildUrlSetXml(b2cFilingsUrls), "utf8");
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-hubs.xml"), buildUrlSetXml(hubUrls), "utf8");

  console.log("Generated segmented XML sitemaps:", {
    core: coreUrls.length,
    taxAccounts: taxAccountsUrls.length,
    compliancePayroll: compliancePayrollUrls.length,
    b2cFilings: b2cFilingsUrls.length,
    hubs: hubUrls.length,
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
