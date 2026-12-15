export interface HubClusterProfile {
  slug: string;
  name: string;
  citySlug: string;
  state: string;
  badge: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  blufSummary: string;
  dominantSectors: string[];
  statutoryHighlights: { label: string; detail: string }[];
  recommendedServices: { label: string; href: string }[];
}

export const HUB_CLUSTERS: Record<string, HubClusterProfile> = {
  "salt-lake-sector-v": {
    slug: "salt-lake-sector-v",
    name: "Salt Lake Sector V & New Town IT Corridor (Kolkata)",
    citySlug: "salt-lake-sector-v",
    state: "West Bengal",
    badge: "Eastern IT / SaaS / BPO Compliance Hub",
    metaTitle: "Payroll, GST & Accounts Outsourcing in Salt Lake Sector V, Kolkata",
    metaDescription:
      "Managed payroll (WB PT Act VI, WBLWF Form D), IT/SaaS accounts department, GST LUT/exports, and 10-day parallel shadow run delivery for Salt Lake Sector V & New Town companies.",
    headline: "Outsourced Accounts, Payroll & GST for Salt Lake Sector V & New Town",
    blufSummary:
      "IT/ITeS, SaaS, and GCC teams in Salt Lake Sector V and Rajarhat New Town get local Barrackpore HQ delivery, 10-day parallel shadow payroll, GST export LUT refunds, WB PT Form III-A, and WBLWF Form D filing under one SLA.",
    dominantSectors: ["IT/SaaS Exporters", "BPO & KPO Centers", "Fintech Startups", "GCC Back-Offices"],
    statutoryHighlights: [
      { label: "WB PT & Form III-A", detail: "Act VI of 1979 monthly PTRC/PTEC & February increment equalization." },
      { label: "GST Export LUT & ITC Refunds", detail: "Zero-rated export invoicing, FIRC matching, and RFD-01 GST refund filing." },
      { label: "WBLWF Form D", detail: "Bi-annual June 30 & Dec 31 filings compliant with Section 9 employer deduction rules." },
    ],
    recommendedServices: [
      { label: "Kolkata Payroll & WB PT Desk", href: "/services/hrms-and-payroll/kolkata" },
      { label: "Corporate GST & Notice Retainer", href: "/services/taxation-and-gst/gst-retainer-and-notices" },
      { label: "Salt Lake IT Payroll Case Study", href: "/case-studies/it-services-payroll-migration-salt-lake" },
    ],
  },
  "peenya-bengaluru": {
    slug: "peenya-bengaluru",
    name: "Peenya & Bommasandra Industrial Manufacturing Belt (Bengaluru)",
    citySlug: "peenya",
    state: "Karnataka",
    badge: "Southern Precision Manufacturing & Aerospace Belt",
    metaTitle: "Factory Compliance, CLRA, Cost Audit & Payroll in Peenya, Bengaluru",
    metaDescription:
      "DISH Factory Licence, CLRA vendor audits, Karnataka PT e-Prerana, KLWB, CARO 2020 inventory/asset audits & Section 148 cost compliance across Peenya, Bommasandra & Jigani.",
    headline: "Factory Compliance, Vendor Audits & Payroll for Peenya & Bommasandra",
    blufSummary:
      "Manufacturing plants in Peenya, Bommasandra, and Jigani face dual regulatory audits across Karnataka DISH safety, CLRA contractor registers, CARO 2020 Clause 3(i)/(ii) asset & inventory verification, and Karnataka Act 14 of 2023 PT rules.",
    dominantSectors: ["Aerospace Ancillaries", "CNC Machine Tools", "Garment & Apparel", "Auto Components"],
    statutoryHighlights: [
      { label: "Karnataka e-Prerana PT", detail: "<₹25,000 Nil; ≥₹25,000 flat ₹200/month with annual ₹2,400 ceiling." },
      { label: "CARO 2020 & MSME 43B(h)", detail: "Physical FAR tagging & 45-day supplier payment tracking for vendor compliance." },
      { label: "KLWB Annual Filings", detail: "December deduction & January 15 portal remittance (₹50 / ₹100 ratio)." },
    ],
    recommendedServices: [
      { label: "Bengaluru Compliance Advisory", href: "/services/compliance-services/bengaluru" },
      { label: "CARO 2020 Asset Verification", href: "/services/finance-and-audit/fixed-asset-verification-and-tagging" },
      { label: "MSME 43B(h) Calculator", href: "/tools/msme-43bh-calculator" },
    ],
  },
  "ambattur-oragadam-chennai": {
    slug: "ambattur-oragadam-chennai",
    name: "Ambattur, Oragadam & Sriperumbudur Auto-Industrial Corridor (Chennai)",
    citySlug: "ambattur",
    state: "Tamil Nadu",
    badge: "Detroit of Asia · Auto & Electronics Manufacturing Hub",
    metaTitle: "Factory DISH, CLRA, GCC PT & Payroll in Ambattur & Oragadam, Chennai",
    metaDescription:
      "TN DISH Form 21/22 returns, Structural Stability certificates, CLRA Form I/IV compliance, Greater Chennai half-yearly PT & outsourced accounts in Ambattur, Oragadam & Sriperumbudur.",
    headline: "DISH Factory Licensing, CLRA & GCC PT Desk for Ambattur & Oragadam",
    blufSummary:
      "Plants across Ambattur Industrial Estate, Oragadam SIPCOT, and Sriperumbudur run under strict TN DISH Form 21/22 cycles, >50 contractor CLRA rules, TNPCB CTO consents, and Greater Chennai Corporation half-yearly Professional Tax.",
    dominantSectors: ["Automotive OEM Vendors", "Electronics EMS", "Heavy Engineering", "Industrial Warehousing"],
    statutoryHighlights: [
      { label: "TN DISH Form 21 & 22", detail: "Half-yearly July 30 & annual Jan 30 returns plus Form 1-A structural stability." },
      { label: "Greater Chennai PT (Half-Yearly)", detail: "August salary deduction due Sep 30 · January salary deduction due Mar 31." },
      { label: "CLRA Vendor Audits", detail: "Principal Employer Form I & Contractor Form IV reconciliation before invoice release." },
    ],
    recommendedServices: [
      { label: "Chennai Dual-Track Compliance", href: "/services/compliance-services/chennai" },
      { label: "Coimbatore DISH Industrial Desk", href: "/services/compliance-services/coimbatore" },
      { label: "Factories Act DISH Licensing", href: "/services/compliance-services/factories-act-licensing-compliance" },
    ],
  },
  "hitec-city-hyderabad": {
    slug: "hitec-city-hyderabad",
    name: "HITEC City, Financial District & Genome Valley (Hyderabad)",
    citySlug: "hyderabad",
    state: "Telangana",
    badge: "Telangana GCC, SaaS & Pharma Compliance Hub",
    metaTitle: "Payroll, Telangana PT Form V, GST & Accounts in HITEC City, Hyderabad",
    metaDescription:
      "Telangana PT Form V (flat ₹200 max, no Feb spike), TGCT monthly returns by 10th, TS-iPASS post-setup compliance, ESOP/NRI TDS 27Q & outsourced accounts for HITEC City & Genome Valley.",
    headline: "Telangana Payroll, GST & Virtual CFO Desk for HITEC City & Genome Valley",
    blufSummary:
      "While TS-iPASS accelerates entity setup in Hyderabad, ongoing monthly filings—TGCT Form V Professional Tax by the 10th (no February spike), EPFO/ESIC by 15th, Challan 281 TDS, and R&D GST/2B reconciliations—require dedicated execution.",
    dominantSectors: ["Global Capability Centers", "SaaS & AI Tech", "Pharma & Biopharma R&D", "E-Commerce D2C"],
    statutoryHighlights: [
      { label: "TGCT Form V by 10th", detail: "Flat ₹150 (₹15k–20k) / ₹200 (>₹20k) monthly PT — capped at ₹2,400/yr." },
      { label: "ESOP / NRI 27Q & Transfer Pricing", detail: "Section 192 perquisite TDS & Form 15CA/15CB for cross-border payments." },
      { label: "Telangana LWF", detail: "Annual January 31 LWF contribution across covered Hyderabad establishments." },
    ],
    recommendedServices: [
      { label: "Hyderabad Payroll & PT Desk", href: "/services/hrms-and-payroll/hyderabad" },
      { label: "Outsourced Accounts Dept", href: "/services/finance-and-audit/outsourced-accounts-department" },
      { label: "Tax Audit & Corporate TDS", href: "/services/taxation-and-gst/corporate-tax-audit-tds" },
    ],
  },
  "bhiwandi-navi-mumbai": {
    slug: "bhiwandi-navi-mumbai",
    name: "Bhiwandi, Taloja & Navi Mumbai Logistics & Manufacturing Belt (MMR)",
    citySlug: "ttc-navi-mumbai",
    state: "Maharashtra",
    badge: "Western Logistics, Cold Chain & E-Commerce Hub",
    metaTitle: "GST VPOB, CLRA, Mahagst PT & Stock Audit in Navi Mumbai & Bhiwandi",
    metaDescription:
      "Multi-state E-Commerce APOB/VPOB GST, CARO 2020 Clause 3(ii) physical warehouse stock audits, Maharashtra Mahagst PT & MLWB compliance across Navi Mumbai, Taloja & Bhiwandi.",
    headline: "Warehouse Stock Audits, E-Com VPOB GST & Compliance in MMR",
    blufSummary:
      "Logistics parks and e-commerce fulfillment centers across Bhiwandi, Taloja MIDC, and TTC Navi Mumbai require verified CARO 2020 inventory audits, Maharashtra Mahagst PT (women ≤₹25k exempt), MLWB remittances, and APOB GST governance.",
    dominantSectors: ["3PL & Cold Storage", "E-Commerce Fulfillment", "Specialty Chemicals", "Data Centers"],
    statutoryHighlights: [
      { label: "Maharashtra PT (Women Exemption)", detail: "Female employees earning ≤₹25,000/mo 100% exempt; Male ₹300 Feb spike." },
      { label: "CARO 2020 Stock Audits", detail: "Wall-to-wall barcode cycle counts & Consortium DP certification." },
      { label: "E-Com APOB / VPOB GST", detail: "Seamless FBA/Quick-Commerce warehouse GST compliance across Maharashtra." },
    ],
    recommendedServices: [
      { label: "Mumbai GST & Tax Desk", href: "/services/taxation-and-gst/mumbai" },
      { label: "Physical Inventory & Stock Audit", href: "/services/finance-and-audit/inventory-and-stock-audit" },
      { label: "E-Commerce GST & VPOB", href: "/filings/ecommerce-gst-vpob" },
    ],
  },
  "naroda-gidc-ahmedabad": {
    slug: "naroda-gidc-ahmedabad",
    name: "Sanand, Changodar & Naroda GIDC Industrial Belt (Ahmedabad)",
    citySlug: "ahmedabad",
    state: "Gujarat",
    badge: "Western Auto, Pharma & Chemical GIDC Hub",
    metaTitle: "GIDC Factory Compliance, Cost Audit & Payroll in Ahmedabad & Sanand",
    metaDescription:
      "Gujarat Factories Rules 1963, GPCB CTE/CTO compliance, Gujarat PT GHN-35, Section 148 cost audit & corporate GST retainers across Sanand, Changodar & Ahmedabad.",
    headline: "Factory Compliance, Cost Audit & Payroll for Sanand & Ahmedabad GIDC",
    blufSummary:
      "Automotive, pharma, and engineering exporters across Sanand GIDC, Changodar, and Naroda operate under Gujarat Factories Rules 1963, GPCB consent monitoring, GHN-35 PT rules (>₹12k ₹200/mo), and Section 148 CRA-1/CRA-4 cost audit norms.",
    dominantSectors: ["Automotive & EV Plants", "Pharma & API", "Textile & Chemicals", "Engineering Exports"],
    statutoryHighlights: [
      { label: "Gujarat PT (GHN-35)", detail: "≤₹12,000 Nil · >₹12,000 flat ₹200/month via municipal/PT portal." },
      { label: "GLWB Bi-Annual Filing", detail: "June 30 & Dec 31 Gujarat Labour Welfare Board remittance (₹6 / ₹18)." },
      { label: "Sec 148 Cost & CARO Audits", detail: "CRA-1 cost sheets & physical asset tagging for GIDC manufacturing units." },
    ],
    recommendedServices: [
      { label: "Ahmedabad Compliance Desk", href: "/services/compliance-services/ahmedabad" },
      { label: "Cost Audit Sec 148", href: "/services/finance-and-audit/cost-audit-and-variance-analysis" },
      { label: "Surat Payroll & PT Services", href: "/services/hrms-and-payroll/surat" },
    ],
  },
};
