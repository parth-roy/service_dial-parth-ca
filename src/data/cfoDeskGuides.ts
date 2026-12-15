export interface CfoDeskGuide {
  slug: string;
  badge: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  blufSummary: string;
  sections: {
    heading: string;
    points: string[];
  }[];
  comparisonRows?: {
    dimension: string;
    inHouse: string;
    serviceDialPod: string;
  }[];
  faqs: { q: string; a: string }[];
  relatedLinks: { label: string; href: string }[];
}

export const CFO_DESK_GUIDES: Record<string, CfoDeskGuide> = {
  "in-house-accountant-vs-outsourced-tco": {
    slug: "in-house-accountant-vs-outsourced-tco",
    badge: "CFO TCO Benchmark · 2026 Cost Model",
    title: "In-House Accounts Team vs Outsourced Accounts Department: Real TCO Comparison",
    metaTitle: "In-House Accountant vs Outsourced Accounts Department Cost India",
    metaDescription:
      "Compare total cost of ownership (TCO) between hiring in-house Tally accountants + part-time CA review vs Service Dial's managed Accounts Department pod across salary, EPF, attrition & notice risk.",
    blufSummary:
      "An in-house senior accountant + junior executive + quarterly external CA review typically costs ₹78,000 to ₹1,35,000/month once EPF, statutory bonus, leave backfill, and GST notice rework are included—whereas a managed Service Dial Accounts Pod delivers continuous Tally/Zoho execution + CMA/CA sign-off for 35–50% less.",
    comparisonRows: [
      {
        dimension: "Monthly Cash Outflow (SME 10–150 Staff)",
        inHouse: "₹78,000 – ₹1,35,000/mo (2 staff + CA retainer + Tally/infra)",
        serviceDialPod: "Fractional pod from ₹15,000 – ₹45,000/mo scaled by volume",
      },
      {
        dimension: "Attrition & Notice Period Disruption",
        inHouse: "High risk — 1 resignation stalls GSTR-1/3B, TDS 7th & audit schedules",
        serviceDialPod: "Zero downtime — multi-tier team with backup reviewer & SLA",
      },
      {
        dimension: "GSTR-2B vs Books & 43B(h) MSME Gatekeeping",
        inHouse: "Often done manually post-quarter or only at September Tax Audit",
        serviceDialPod: "18th-of-month GSTR-2B lock + weekly MSME 45-day ageing tracker",
      },
      {
        dimension: "Accountability & Statutory Confidentiality",
        inHouse: "Single-person dependency with informal spreadsheet tracking",
        serviceDialPod: "Bilateral NDA, MCA Rule 11(g) Audit Trail & Day-5 MIS pack",
      },
    ],
    sections: [
      {
        heading: "Where In-House SME Accounts Departments Silently Leak Cash",
        points: [
          "Missed GSTR-2B supplier defaults causing 100% ITC reversal + 18% Section 50 GST interest.",
          "Unflagged MSME Udyam supplier bills crossing 45 days on March 31, triggering Section 43B(h) 30% corporate tax add-back.",
          "Late Challan 281 TDS deposits (1.5%/month under Sec 201(1A)) and ₹200/day Sec 234E late fees on quarterly 24Q/26Q returns.",
        ],
      },
      {
        heading: "How the Service Dial Accounts Pod Integrates Without Disruption",
        points: [
          "Works directly inside your existing TallyPrime, Zoho Books, or ERP cloud environment (you retain 100% license & data ownership).",
          "Weekly bank, payment gateway, and vendor invoice posting + senior CMA/CA review prior to every statutory cutoff (7th TDS, 10th/15th EPF/ESIC, 20th GSTR-3B).",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we outsource only bookkeeping and GST while keeping our current statutory auditor?",
        a: "Yes. Most clients keep their existing statutory auditor for year-end Companies Act sign-off while Service Dial runs daily bookkeeping, bank recos, payroll, GST/TDS, and compiles the clean audit pack.",
      },
      {
        q: "How quickly can an outsourced accounts pod take over from our exiting accountant?",
        a: "Onboarding completes in 7–10 business days including trial balance verification, unfiled GST/TDS health check, and opening balance reconciliation.",
      },
    ],
    relatedLinks: [
      { label: "Calculate Your Accounts TCO", href: "/tools/accounts-department-tco-calculator" },
      { label: "Outsourced Accounts Dept Service", href: "/services/finance-and-audit/outsourced-accounts-department" },
      { label: "GST Retainer & DRC-01 Desk", href: "/services/taxation-and-gst/gst-retainer-and-notices" },
    ],
  },

  "drc-01-gst-notice-response-guide": {
    slug: "drc-01-gst-notice-response-guide",
    badge: "Indirect Tax Defense · CGST Sections 61, 73 & 74",
    title: "How CFOs & Controllers Should Handle GST ASMT-10, DRC-01B/C & DRC-01 Notices",
    metaTitle: "GST DRC-01 & ASMT-10 Notice Reply Guide & Checklist (India)",
    metaDescription:
      "Step-by-step response workflow for GST ASMT-10 scrutiny, Rule 88C/88D (DRC-01B/DRC-01C) intimations, and Section 73/74 DRC-01 Show Cause Notices in India.",
    blufSummary:
      "Automated portal intimations (DRC-01B for GSTR-1 vs 3B gaps and DRC-01C for GSTR-3B vs 2B excess ITC) carry strict 7-day reply windows, while ASMT-10/DRC-01 notices typically allow 30 days. Never pay an algorithmic demand blindly without first compiling invoice-level Rule 36(4) / Section 16(2)(aa) reconciliations.",
    sections: [
      {
        heading: "Common GST Notice Codes & Exact Action Windows",
        points: [
          "DRC-01B (Rule 88C): GSTR-1 tax > GSTR-3B tax — respond in Part B within 7 days (credit note adjustments, clerical reporting fixes, or DRC-03 differential tax).",
          "DRC-01C (Rule 88D): GSTR-3B ITC > GSTR-2B ITC — reply within 7 days detailing timing differences, RCM credit, or supplier amendments.",
          "ASMT-10 (Sec 61 Scrutiny): Officer-initiated return mismatch — file ASMT-11 tabular reconciliation within 30 days to prevent escalation to Section 73 DRC-01.",
          "DRC-01 Show Cause Notice (Sec 73 / 74): Demands formal reply in DRC-06 + personal hearing submission backed by tax invoices, e-way bills, and bank payment proofs (Rule 180-day vendor payment condition).",
        ],
      },
      {
        heading: "Documents Needed Before Filing Your Reply",
        points: [
          "Invoice-level GSTR-2B vs Purchase Register reconciliation for the relevant financial year.",
          "Bank payment proofs (UTR/NEFT statements) establishing payment to supplier within 180 days (Rule 37 compliance).",
          "Supplier GSTR-1 & 3B filing status logs plus Rule 37A reversal check.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can Service Dial draft replies to legacy FY 2017-18 to FY 2023-24 DRC-01 notices?",
        a: "Yes. Our Indirect Tax desk prepares year-wise invoice reconciliations, drafts factual Section 73/74 DRC-06 legal submissions, and supports authorized CA/advocate representation.",
      },
      {
        q: "What happens if we ignore a DRC-01B or DRC-01C intimation for 7 days?",
        a: "Non-response automatically blocks filing of the next month's GSTR-1 under Rule 59(6) and can trigger Rule 86A Electronic Credit Ledger blocking.",
      },
    ],
    relatedLinks: [
      { label: "GST Notice Defense Service", href: "/services/taxation-and-gst/gst-retainer-and-notices" },
      { label: "MSME 43B(h) Audit Tool", href: "/tools/msme-43bh-calculator" },
      { label: "Outsourced Accounts Dept", href: "/services/finance-and-audit/outsourced-accounts-department" },
    ],
  },

  "monthly-accounts-gst-close-checklist": {
    slug: "monthly-accounts-gst-close-checklist",
    badge: "Month-End SOP · Day 1 to Day 25 Calendar",
    title: "The Monthly Accounts, Payroll, TDS & GST Compliance Close Calendar (India)",
    metaTitle: "Monthly Accounts, TDS, EPF & GST Compliance Calendar India (2026)",
    metaDescription:
      "Master monthly compliance calendar for Indian companies: Day 5 accounts close, 7th Challan 281 TDS, 10th Telangana PT, 11th GSTR-1, 15th EPF/ESIC, and 20th GSTR-3B.",
    blufSummary:
      "High-performing finance teams lock salary sheets on the 25th, close trial balances by the 5th working day, clear TDS by the 7th, file GSTR-1 by the 11th, remit EPF/ESIC by the 15th, lock GSTR-2B matches on the 18th, and submit GSTR-3B on the 20th with zero penal interest.",
    sections: [
      {
        heading: "Standardized Monthly Statutory Sequence",
        points: [
          "Day 1–5: Bank & payment gateway reconciliation, vendor accrual booking, payroll payout, and preliminary P&L/Trial Balance.",
          "7th of Month: Deposit Salary (192) & Non-Salary (194C/J/I/Q) TDS via Challan ITNS 281.",
          "10th–11th of Month: Telangana Form V PT (10th), GSTR-1 outward sales filing (11th), early EPFO/ESIC ECR submission.",
          "14th–18th of Month: Download GSTR-2B, reconcile against Tally/Zoho purchase register, notify defaulting vendors before clearing payouts.",
          "15th of Month: Final statutory cutoff for EPFO ECR & ESIC remittance (12%+13% EPF / 0.75%+3.25% ESIC).",
          "20th of Month: File monthly GSTR-3B & PMT-06 GST tax payment; clear applicable state PT/LWF returns.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Service Dial execute all dates across Accounts, Payroll, TDS, and GST under one SLA?",
        a: "Yes. Our combined Accounts + Payroll + Tax pod eliminates the friction of managing three separate vendors by reconciling salary registers, TDS 24Q, and accounting ledgers from one unified closing calendar.",
      },
    ],
    relatedLinks: [
      { label: "Outsourced Accounts Dept", href: "/services/finance-and-audit/outsourced-accounts-department" },
      { label: "Managed Payroll Services", href: "/services/hrms-and-payroll/managed-payroll-outsourcing" },
      { label: "Accounts TCO Calculator", href: "/tools/accounts-department-tco-calculator" },
    ],
  },
};
