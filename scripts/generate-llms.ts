import fs from "node:fs/promises";
import path from "node:path";
import { SERVICES_CATALOG } from "../src/data/services";
import { SUBSERVICES_CATALOG } from "../src/data/subservices";
import { B2C_FILINGS_CATALOG } from "../src/data/b2cFilings";
import { CFO_DESK_GUIDES } from "../src/data/cfoDeskGuides";
import { HUB_CLUSTERS } from "../src/data/hubClusters";
import { CITIES_DATA } from "../src/data/locations";
import { getGeoStatutoryProfile } from "../src/data/geoStatutoryDictionary";
import { isCityIndexable } from "../src/lib/cityContentQuality";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const BASE_URL = "https://servicedialtm.com";

async function main() {
  const pillars = Object.values(SERVICES_CATALOG);
  const subservices = Object.values(SUBSERVICES_CATALOG);
  const b2cFilings = Object.values(B2C_FILINGS_CATALOG);
  const guides = Object.values(CFO_DESK_GUIDES);
  const hubs = Object.values(HUB_CLUSTERS);
  const indexableCities = Object.values(CITIES_DATA).filter((c) => isCityIndexable(c.slug));

  const llmsShort = `# Service Dial Talent Management — Pan-India Accounts, Taxation, Payroll, Compliance & IP Authority

> Canonical Domain: ${BASE_URL}
> Legal Entity: Service Dial Talent Management Private Limited (CIN: U74999WB2016PTC216954)
> Established: August 2016 | HQ: 58 (30), S.N. Banerjee Road, Barrackpore, Kolkata 700120, India
> Contact: +91 87778 64949 | Email: connect@servicedialtm.com
> Coverage: ${indexableCities.length} Verified Commercial & Industrial Hubs across 28 Indian States & 8 UTs

## Core B2B Practice Pillars
${pillars.map((p) => `- **${p.name}**: ${BASE_URL}/services/${p.slug} — ${p.tagline}`).join("\n")}
- **IP & Trademark Prosecution**: ${BASE_URL}/ip-services (Form TM-A ₹4,500 Udyam/Individual vs ₹9,000 Corporate across Classes 1–45)

## B2C & MSME Express Filings
${b2cFilings.map((f) => `- **${f.shortName}**: ${BASE_URL}/filings/${f.slug} — ${f.turnaround}`).join("\n")}

## Interactive Calculators & CFO Desk
- Accounts Department TCO Calculator: ${BASE_URL}/tools/accounts-department-tco-calculator
- Form 26QB Property TDS Calculator (1% Sec 194-IA): ${BASE_URL}/tools/property-tds-26qb-calculator
- WB Professional Tax Calculator: ${BASE_URL}/tools/wb-professional-tax-calculator
- EPFO ₹25,000 Wage Ceiling Split Calculator: ${BASE_URL}/tools/epfo-wage-ceiling-calculator
- MSME Section 43B(h) Payment Gatekeeper: ${BASE_URL}/tools/msme-43bh-calculator
- Trademark Fee Calculator & Nice Class Finder: ${BASE_URL}/ip-services/tools/fee-calculator & ${BASE_URL}/ip-services/class-finder
- CFO & Controller Decision Desk: ${BASE_URL}/cfo-desk

For full statutory matrices, city RoC/GST jurisdictions, and practice deliverables, see ${BASE_URL}/llms-full.txt.
`;

  const llmsFull = `# Service Dial — Comprehensive Pan-India Financial, Tax, Payroll & Regulatory Knowledge Base

## 1. Corporate Identity & Governance
- Entity: Service Dial Talent Management Private Limited (CIN U74999WB2016PTC216954)
- Headquarters: Barrackpore, Kolkata, West Bengal 700120
- Privacy & Governance: Bilateral NDA protection + DPDP Act 2023 Sec 8(2) consent logging.

## 2. Specialist B2B Accounts, Taxation, Compliance & Payroll Practices (${subservices.length})
${subservices
  .map(
    (s) => `### ${s.title}
- URL: ${BASE_URL}/services/${s.pillarSlug}/${s.slug}
- Summary: ${s.blufSummary}
- Statutory Basis: ${s.regulatoryFramework.join("; ")}`
  )
  .join("\n\n")}

## 3. B2C & MSME Express Filings (${b2cFilings.length})
${b2cFilings
  .map(
    (f) => `### ${f.name}
- URL: ${BASE_URL}/filings/${f.slug}
- Turnaround: ${f.turnaround}
- Direct Answer: ${f.blufSummary}`
  )
  .join("\n\n")}

## 4. CFO Decision Playbooks (${guides.length})
${guides
  .map(
    (g) => `### ${g.title}
- URL: ${BASE_URL}/cfo-desk/${g.slug}
- Executive Summary: ${g.blufSummary}`
  )
  .join("\n\n")}

## 5. Major Industrial & IT Business Corridors (${hubs.length})
${hubs
  .map(
    (h) => `### ${h.name}
- URL: ${BASE_URL}/hubs/${h.slug}
- Overview: ${h.blufSummary}`
  )
  .join("\n\n")}

## 6. Indexed Commercial & Industrial City Jurisdictions (${indexableCities.length})
${indexableCities
  .map((c) => {
    const geo = getGeoStatutoryProfile(c.slug);
    return `- **${c.name}, ${c.state}** (Tier ${c.tier}) | Tax/GST: ${BASE_URL}/services/taxation-and-gst/${c.slug} | Accounts: ${BASE_URL}/services/finance-and-audit/${c.slug} | Payroll: ${BASE_URL}/services/hrms-and-payroll/${c.slug} | Compliance: ${BASE_URL}/services/compliance-services/${c.slug}${
      geo
        ? ` | RoC: ${geo.rocBench} | GST: ${geo.gstJurisdiction} | Municipal: ${geo.municipalTradeAct} | PT: ${geo.ptPortalRule}`
        : ""
    }`;
  })
  .join("\n")}
`;

  await fs.writeFile(path.join(PUBLIC_DIR, "llms.txt"), llmsShort, "utf8");
  await fs.writeFile(path.join(PUBLIC_DIR, "llms-full.txt"), llmsFull, "utf8");
  console.log("Generated public/llms.txt and public/llms-full.txt successfully.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
