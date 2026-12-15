export interface B2CFilingProfile {
  slug: string;
  badge: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  blufSummary: string;
  startingFeeNote: string;
  turnaround: string;
  checklist: string[];
  statutoryRules: { label: string; detail: string }[];
  faqs: { q: string; a: string }[];
  relatedLinks: { label: string; href: string }[];
}

export const B2C_FILINGS_CATALOG: Record<string, B2CFilingProfile> = {
  "itr-filing": {
    slug: "itr-filing",
    badge: "Individual, Salaried, Freelancer & NRI Tax Desk",
    name: "CA-Assisted Income Tax Return (ITR-1, ITR-2, ITR-3, ITR-4) Filing",
    shortName: "ITR Filing",
    metaTitle: "Income Tax Return (ITR-1/2/3/4) CA-Assisted Filing Online India",
    metaDescription:
      "Fast CA-reviewed ITR filing across India for salaried employees, capital gains/ESOP/RSU holders, F&O traders, doctors/consultants (Sec 44ADA) & NRIs. Zero AIS/26AS mismatch.",
    blufSummary:
      "Filing the wrong ITR form or ignoring AIS/26AS & Schedule FA disclosures triggers Section 139(9) defective return or Section 143(1) tax demand notices. Service Dial reconciles Form 16, Zerodha/Groww capital gains P&L, foreign RSUs, and 44AD/44ADA business income before uploading.",
    startingFeeNote: "Transparent starter plans (ITR-1 salaried to ITR-3 F&O/Capital Gains)",
    turnaround: "Same-Day Computation & 24-Hour E-Verification",
    checklist: [
      "PAN, Aadhaar & Income Tax Portal Password (or e-Filing OTP)",
      "Form 16 Part A/B (Salaried) + AIS & Form 26AS Reconciliation",
      "Broker Tax P&L Statement (Equity STCG/LTCG, Mutual Funds, F&O, Crypto)",
      "Bank Interest Certificates, Home Loan 24(b) & 80C/80D/NPS Proofs (if Old Regime)",
    ],
    statutoryRules: [
      { label: "ITR-1 (Sahaj)", detail: "Resident individuals earning ≤₹50L from salary, 1 house property & bank interest." },
      { label: "ITR-2 (Capital Gains / NRI / RSU)", detail: "Salary + stock/mutual fund LTCG/STCG, >1 house property, ESOPs, or Foreign Assets (Schedule FA)." },
      { label: "ITR-3 (F&O, Intraday & Proprietors)", detail: "Business/trading income, F&O turnover, audit checks u/s 44AB & Balance Sheet." },
      { label: "ITR-4 (Sugam 44AD / 44ADA)", detail: "50% presumptive taxation for freelancers/consultants (≤₹75L) & small businesses (≤₹3 Cr)." },
    ],
    faqs: [
      {
        q: "Should I pick the Old Tax Regime or New Tax Regime (Sec 115BAC)?",
        a: "We compute your exact tax liability side-by-side under both Old and New Tax Regimes after factoring HRA, Section 80C/80D/80CCD(1B), and home loan interest so you legally pay whichever saves more.",
      },
      {
        q: "Do I need ITR-2 or ITR-3 for Equity Delivery, Mutual Funds, and F&O trading?",
        a: "Equity/Mutual Fund short-term or long-term capital gains use ITR-2 (or ITR-3 if you also trade Futures & Options/Intraday, which count as business income).",
      },
    ],
    relatedLinks: [
      { label: "Tax Notice Resolution (139(9)/143(1))", href: "/filings/tax-notice-resolution" },
      { label: "Property TDS Form 26QB", href: "/filings/form-26qb-property-tds" },
      { label: "Trademark Registration (₹4,500 Individual)", href: "/ip-services" },
    ],
  },

  "form-26qb-property-tds": {
    slug: "form-26qb-property-tds",
    badge: "Urgent Property Buyer Compliance · Sec 194-IA & 195",
    name: "Property Purchase 1% TDS Form 26QB & Form 16B Filing Service",
    shortName: "Form 26QB Property TDS",
    metaTitle: "Form 26QB Property TDS Filing Online (1% Sec 194-IA & Form 16B)",
    metaDescription:
      "File Form 26QB 1% TDS on property purchase ≥₹50 Lakhs online across India, download Form 16B on TRACES, handle multiple buyers/sellers, and avoid ₹200/day 234E late fees.",
    blufSummary:
      "Under Section 194-IA of the Income Tax Act, every buyer purchasing immovable property (flat, plot, commercial shop) valued at ₹50 Lakhs or more (stamp duty or sale value, whichever is higher) must deduct 1% TDS and file Form 26QB within 30 days from the end of the payment month — separate per buyer-seller pair.",
    startingFeeNote: "Fixed per-challan assistance + TRACES Form 16B retrieval",
    turnaround: "Same-Day Form 26QB Challan & Payment + TRACES Form 16B Download",
    checklist: [
      "Buyer(s) & Seller(s) PAN Cards, Aadhaar & Contact Details",
      "Property Address, Stamp Duty Value & Total Consideration Schedule",
      "Date & Amount of Each Tranche / Registration Installment Paid",
      "Seller Residential Status Confirmation (Resident Sec 194-IA vs NRI Sec 195 Form 27Q!)",
    ],
    statutoryRules: [
      { label: "Multiple Buyers / Sellers Rule", detail: "Amended 194-IA checks total property consideration (≥₹50L) and requires separate Form 26QB per buyer-seller pair." },
      { label: "Strict 30-Day Cutoff", detail: "Form 26QB is due within 30 days from the end of the month in which installment/registration deduction happens." },
      { label: "Severe Late Penalties", detail: "Late filing triggers mandatory ₹200/day fee (Sec 234E) plus 1%–1.5% monthly interest (Sec 201(1A))." },
      { label: "CRITICAL NRI Trap (Sec 195)", detail: "If the seller is an NRI, DO NOT file Form 26QB — buyer MUST obtain TAN and file Form 27Q (12.5%+ surcharge/cess or LDC)." },
    ],
    faqs: [
      {
        q: "Does the ₹50 Lakh threshold apply to combined property value if there are two joint buyers or two sellers?",
        a: "Yes. Following Finance Act amendments, if total consideration or stamp duty value of the property is ₹50 Lakhs or above, 1% TDS applies regardless of each co-owner's split — and separate Form 26QB returns are filed per buyer-seller combination.",
      },
      {
        q: "I already missed the 30-day Form 26QB deadline — can Service Dial clear late fees & Form 16B?",
        a: "Yes. We calculate exact Section 234E ₹200/day fee + Section 201(1A) interest, process payment online via e-Pay Tax, and retrieve verified Form 16B from TRACES for your bank loan / builder closure.",
      },
    ],
    relatedLinks: [
      { label: "Property TDS 26QB Calculator", href: "/tools/property-tds-26qb-calculator" },
      { label: "ITR Filing (Capital Gains / House Property)", href: "/filings/itr-filing" },
      { label: "Income Tax Notice Resolution", href: "/filings/tax-notice-resolution" },
    ],
  },

  "tax-notice-resolution": {
    slug: "tax-notice-resolution",
    badge: "Income Tax E-Proceedings & Demand Defense",
    name: "Income Tax Notice Reply (Sec 139(9), 143(1), AIS Mismatch & 148A)",
    shortName: "Tax Notice Reply",
    metaTitle: "Income Tax Notice Reply Service (139(9), 143(1), AIS Mismatch) India",
    metaDescription:
      "Resolve Income Tax Section 139(9) defective return notices, Section 143(1) demand adjustments, high-value AIS/SFT scrutiny, and e-Campaign responses with CA representation.",
    blufSummary:
      "Most Section 139(9) defective notices and Section 143(1) tax demands stem from AIS dividend/property/mutual fund mismatches, wrong ITR selection, or missed TDS credit in Form 26AS. Timely online rectification (Section 154) or revised return eliminates erroneous demands without court escalation.",
    startingFeeNote: "Notice review & compliance strategy before drafting reply",
    turnaround: "Notice Audit Within 4 Hours · E-Proceedings Reply Drafted in 24–48h",
    checklist: [
      "Copy of Notice / Intimation PDF (DIN Number & Assessment Year)",
      "Copy of Filed ITR-V, Computation of Income & JSON",
      "AIS / TIS Statement & Form 26AS for the Notice Assessment Year",
    ],
    statutoryRules: [
      { label: "Sec 139(9) Defective Return", detail: "Usually 15-day window to file corrected XML/JSON when balance sheet, audit, or gross receipts mismatch 26AS." },
      { label: "Sec 143(1) Demand Intimation", detail: "Verify TDS credits, challan CINs & regime choice; respond via Agree/Disagree or file Sec 154 rectification." },
      { label: "AIS / Insight Portal e-Campaign", detail: "Respond to property purchase, F&O, FD interest, or credit card high-value SFT flags before 148A notice." },
    ],
    faqs: [
      {
        q: "If I get a Section 143(1) tax demand notice, should I pay it right away?",
        a: "No—first audit whether CPC disallowed a valid TDS credit, misread carried-forward losses, or applied the wrong tax regime. Many demands reduce to zero via online Section 154 rectification or Revised Return.",
      },
    ],
    relatedLinks: [
      { label: "ITR-1/2/3/4 Filing Desk", href: "/filings/itr-filing" },
      { label: "Corporate GST DRC-01 Defense", href: "/services/taxation-and-gst/gst-retainer-and-notices" },
    ],
  },

  "ecommerce-gst-vpob": {
    slug: "ecommerce-gst-vpob",
    badge: "Amazon, Flipkart, Meesho, Blinkit & Zepto Sellers",
    name: "E-Commerce GST Registration, VPOB & APOB Multi-State Compliance",
    shortName: "E-Commerce GST & VPOB",
    metaTitle: "E-Commerce GST Registration & Multi-State VPOB/APOB India",
    metaDescription:
      "Fast GST registration for Amazon, Flipkart, Meesho & quick-commerce sellers across India. Home/coworking NOC, APOB/VPOB state warehouse additions, TCS/TDS matching & GSTR-1/3B.",
    blufSummary:
      "Selling goods on Amazon, Flipkart, or Meesho generally mandates regular GST registration from Rupee 1 (without the ₹40L exemption), and storing FBA/quick-commerce inventory in another state requires Additional Place of Business (APOB) or Virtual Place of Business (VPOB) approval in that state.",
    startingFeeNote: "Single-state GST launch + multi-state APOB/VPOB support",
    turnaround: "GST Application Filed in 24–48 Hours (ARN Generated Same Day)",
    checklist: [
      "PAN, Aadhaar, Passport Photo & Cancelled Cheque / Bank Statement",
      "Premises Proof: Electricity Bill + Rent Agreement / Consent NOC",
      "Marketplace Seller ID / State FBA Warehouse Allocation Letter (for APOB/VPOB)",
    ],
    statutoryRules: [
      { label: "Mandatory GST u/s 24", detail: "Taxable goods sellers on Amazon/Flipkart require regular GST regardless of turnover." },
      { label: "APOB / VPOB for Multi-State FBA", detail: "Inter-state fulfillment centers require state GST + warehouse NOC agreement uploaded on GST portal." },
      { label: "TCS Section 52 Matching", detail: "Monthly reconciliation of Amazon/Flipkart TCS credits into Electronic Cash Ledger alongside GSTR-1/3B." },
    ],
    faqs: [
      {
        q: "Can I register for E-Commerce GST from a residential address or rented home?",
        a: "Yes, provided you attach an electricity/property tax bill in the owner's name alongside a signed Consent Letter (NOC) / Rent Agreement and clear Aadhaar/biometric verification if flagged.",
      },
      {
        q: "Do you also register my D2C brand trademark for Amazon Brand Registry?",
        a: "Yes. Filing Form TM-A through Service Dial generates your TM Application Number on the same day so you can unlock Amazon Brand Registry quickly.",
      },
    ],
    relatedLinks: [
      { label: "Trademark Registration (Brand Registry)", href: "/ip-services" },
      { label: "Trademark Class Finder (1–45)", href: "/ip-services/class-finder" },
      { label: "Corporate GST & 2B Retainer", href: "/services/taxation-and-gst/gst-retainer-and-notices" },
    ],
  },

  "business-registration-india": {
    slug: "business-registration-india",
    badge: "Sole Proprietor, Udyam MSME, FSSAI, LLP & Pvt Ltd",
    name: "Business Setup Pack: Proprietorship, Udyam MSME, GST, FSSAI & LLP/Pvt Ltd",
    shortName: "Business Registration",
    metaTitle: "Company, LLP, Proprietorship, Udyam MSME & FSSAI Registration India",
    metaDescription:
      "Launch compliant across India: Sole Proprietorship, Udyam MSME Certificate (50% Trademark discount), GST, Basic/State FSSAI License, LLP & Private Limited incorporation.",
    blufSummary:
      "Every Indian business needs matching legal registrations before opening a current bank account or onboarding enterprise vendors: Proprietorship + Udyam MSME + Shop Act/GST for solo founders, or MCA SPICe+ Private Limited / FiLLiP LLP for funded/multi-partner companies.",
    startingFeeNote: "Transparent Govt Challan + Professional Filing Packages",
    turnaround: "Udyam / Proprietorship in 24h · LLP / Pvt Ltd SPICe+ in 5–10 Working Days",
    checklist: [
      "Promoter PAN, Aadhaar, Photo & Latest Bank Statement / Utility Bill",
      "Registered Office Electricity Bill + Owner NOC / Rent Agreement",
      "2 Proposed Entity Names & Main Business Activity Description",
    ],
    statutoryRules: [
      { label: "Udyam MSME Advantage", detail: "Unlocks 50% Trademark fee subsidy (₹4,500 vs ₹9,000), Sec 43B(h) 45-day buyer protection, & GeM tenders." },
      { label: "Private Limited (SPICe+)", detail: "All-in-one PAN, TAN, EPFO, ESIC, Bank Account & Incorporation Certificate (INC-20A mandatory within 180 days)." },
      { label: "State FSSAI Food License", detail: "Mandatory for cloud kitchens, restaurants, spice/food D2C brands & importers before listing on Swiggy/Zomato/Amazon." },
    ],
    faqs: [
      {
        q: "Should I start as a Sole Proprietorship or Private Limited company?",
        a: "Start with Proprietorship + Udyam + GST + Shop Act if you want minimal annual MCA cost (~₹0 ROC filings); choose Private Limited or LLP if you have co-founders, seek equity funding, or need limited personal liability.",
      },
    ],
    relatedLinks: [
      { label: "Trademark Registration (₹4,500 Udyam)", href: "/ip-services/tools/fee-calculator" },
      { label: "E-Commerce GST & VPOB", href: "/filings/ecommerce-gst-vpob" },
      { label: "ROC / MCA Annual Compliance", href: "/services/taxation-and-gst/roc-mca-compliance" },
    ],
  },
};
