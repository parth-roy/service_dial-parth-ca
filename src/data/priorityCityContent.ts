export interface PriorityCityStatuteRow {
  filing: string;
  authority: string;
  scheduleOrRule: string;
  practitionerNote: string;
}

export interface PriorityCityContent {
  badge: string;
  headlineBluf: string;
  localDeskTitle: string;
  localDeskSummary: string;
  fieldExampleLabel: string;
  fieldExampleText: string;
  checklistTitle: string;
  checklistRows: PriorityCityStatuteRow[];
  ptSlabsTitle?: string;
  ptSlabs?: { slab: string; deduction: string }[];
  leadHeading: string;
  leadCta: string;
  relatedLinks: { label: string; href: string }[];
  localFaqs: { q: string; a: string }[];
}

export const PRIORITY_CITY_CONTENT: Record<string, PriorityCityContent> = {
  "compliance-services:coimbatore": {
    badge: "TN DISH Portal & CLRA Industrial Compliance Desk · Coimbatore",
    headlineBluf:
      "Manufacturing units across SIDCO Kurichi, Peelamedu, Neelambur, Malumichampatti, and CODISSIA Industrial Park must keep TN DISH Factory Licences matched to actual connected machinery kW/HP load, renew Chartered Engineer Structural Stability Certificates, file Form 21 (July 30) & Form 22 (Jan 30), and verify contractor CLRA Form IV & TN National/Festival Holidays compliance.",
    localDeskTitle: "Coimbatore Factory & Engineering Cluster Statutory Audit Desk",
    localDeskSummary:
      "Coimbatore's pump, foundry, CNC engineering, and textile units face routine joint-director DISH and Labour Inspector scrutiny over unapproved HP capacity expansions, missing Structural Stability certificates, and contract workers crossing continuous engagement thresholds under the TN Conferment of Permanent Status Act.",
    fieldExampleLabel: "Typical Foundry / Auto-Ancillary Audit Walkthrough (SIDCO Kurichi Pattern)",
    fieldExampleText:
      "In a 120-worker pump foundry pre-inspection review, we reconcile three items in week one: (1) sanctioned vs installed HP/kW load on the TN DISH portal, (2) Structural Stability Form 1-A dates alongside Form 21/22 filings, and (3) contractor Form IV licence caps matched line-by-line against EPFO TRRN challans and TN National & Festival Holidays wage proofs.",
    checklistTitle: "Coimbatore & Tamil Nadu Statutory Inspection Readiness Matrix",
    checklistRows: [
      {
        filing: "TN DISH Factory Licence & HP/KW Load",
        authority: "Joint Director of Industrial Safety & Health (DISH), Coimbatore",
        scheduleOrRule: "Form 1 Plan Approval + Form 2 Licence Renewal",
        practitionerNote:
          "Additional CNC machines or induction furnaces installed without revised DISH plan approval invalidate annual Factory Licence renewal under Tamil Nadu Factories Rules.",
      },
      {
        filing: "Half-Yearly (Form 21) & Annual (Form 22)",
        authority: "TN DISH e-Portal (Labour Welfare & Safety Inspectorate)",
        scheduleOrRule: "Form 21 due July 30 · Form 22 due Jan 30",
        practitionerNote:
          "Consolidated man-days, accident disclosures, canteen/medical compliance, and overtime records must tally exactly with monthly muster rolls and EPF counts.",
      },
      {
        filing: "Structural Stability Certificate",
        authority: "TN Recognized Competent Person / Structural Engineer",
        scheduleOrRule: "Mandatory before new machinery installation or shed extension",
        practitionerNote:
          "Absence of a valid Structural Stability report stalls DISH renewal and triggers show-cause notices during foundry/textile inspections.",
      },
      {
        filing: "CLRA (Form I/IV), TN Holidays & Permanent Status Act",
        authority: "Assistant Commissioner of Labour (Coimbatore Circle)",
        scheduleOrRule: "TN National & Festival Holidays Act + 480-day threshold monitoring",
        practitionerNote:
          "Principal Employers must track continuous contract tenure to avoid deemed-permanency claims and enforce double-wage/holiday declarations.",
      },
    ],
    leadHeading: "Request Coimbatore Factory & Labour Compliance Audit",
    leadCta: "Book Coimbatore DISH & CLRA Audit",
    relatedLinks: [
      { label: "Factories Act DISH Licensing", href: "/services/compliance-services/factories-act-licensing-compliance" },
      { label: "Contractor CLRA Compliance", href: "/services/compliance-services/contractor-labour-clra-compliance" },
      { label: "EPFO ₹25k Wage Ceiling Tool", href: "/tools/epfo-wage-ceiling-calculator" },
    ],
    localFaqs: [
      {
        q: "When are TN DISH Form 21 and Form 22 due for factories in Coimbatore?",
        a: "Under the Tamil Nadu Factories Rules, the Half-Yearly Return (Form 21) must be filed via the TN DISH portal on or before July 30, and the Annual Return (Form 22) must be filed on or before January 30 each year.",
      },
      {
        q: "What happens if our Coimbatore plant adds new CNC machines or increases connected HP without updating DISH?",
        a: "Installed horsepower/kW exceeding sanctioned capacity violates Section 6 of the Factories Act and blocks Factory Licence renewal. We file revised plan drawings and stability endorsements with the Coimbatore DISH circle before inspection.",
      },
      {
        q: "How does the TN Conferment of Permanent Status Act affect contract manpower in Peelamedu & Kurichi?",
        a: "Under the Tamil Nadu Industrial Establishments (Conferment of Permanent Status to Workmen) Act, workers completing 480 days of continuous service in 24 calendar months attract permanency claims unless genuine core-vs-ancillary CLRA demarcation and Form I/IV controls are maintained.",
      },
    ],
  },

  "compliance-services:chennai": {
    badge: "Dual-Track Advisory: OMR/Guindy ITeS + Ambattur & Oragadam Manufacturing",
    headlineBluf:
      "Chennai establishments split cleanly across two statutory tracks: OMR, Tidel Park, and Guindy IT/ITeS corridors require Tamil Nadu Shops & Establishments Form Y registration, half-yearly Form O returns, POSH IC filings, and Greater Chennai Corporation Half-Yearly PT (due Sep 30 & Mar 31), whereas Ambattur, Oragadam, and Sriperumbudur plants require DISH Form 21/22, CLRA >50 thresholds, and TNPCB consents.",
    localDeskTitle: "Chennai Commercial (IT/ITeS) vs Industrial (DISH/SIPCOT) Execution Desk",
    localDeskSummary:
      "Most multi-location companies in Chennai fail audits by mixing IT park Shops & Establishments schedules with industrial CLRA contractor requirements or applying monthly PT logic instead of Greater Chennai Corporation's twice-yearly slab assessment.",
    fieldExampleLabel: "Typical Dual-Site Chennai Audit Pattern (OMR Office + Oragadam Plant)",
    fieldExampleText:
      "For an enterprise operating a 200-seat office in Tidel Park (OMR) alongside an assembly unit in Oragadam SIPCOT, we run two parallel calendars: Form Y/O S&E registers, POSH District Officer submissions, and August/January GCC PT runs for OMR, paired with DISH Form 21/22, Contractor Form IV headcount audits, and TNPCB CTO compliance for Oragadam.",
    checklistTitle: "Chennai Dual-Track Statutory Filing Calendar",
    checklistRows: [
      {
        filing: "TN Shops & Establishments Registration (Form Y) & Form O",
        authority: "Commissioner of Labour Tamil Nadu (labour.tn.gov.in)",
        scheduleOrRule: "Form Y online certificate + Form O half-yearly return",
        practitionerNote:
          "Covers OMR, Guindy, DLF Porur, Nungambakkam, and Ambattur IT/commercial offices including 24x7 night-shift women safety consent conditions.",
      },
      {
        filing: "Greater Chennai Corporation Professional Tax (Half-Yearly)",
        authority: "Greater Chennai Corporation (GCC Revenue Dept.)",
        scheduleOrRule: "August salary deduction due Sep 30 · January deduction due Mar 31",
        practitionerNote:
          "Unlike monthly PT states, GCC assesses half-yearly gross salary slabs directly (capped at ₹1,250 per half-year / ₹2,500 annually).",
      },
      {
        filing: "TN DISH Factory Licence & CLRA (>50 Contractors)",
        authority: "DISH Chennai / Sriperumbudur Circle & ALC Labour",
        scheduleOrRule: "Form 21 (Jul 30) · Form 22 (Jan 30) · Form I/IV Licences",
        practitionerNote:
          "Mandatory across Ambattur Industrial Estate, Oragadam, Sriperumbudur, and Maraimalai Nagar OEM vendor belts.",
      },
      {
        filing: "POSH Internal Committee & District Nodal Officer Filing",
        authority: "District Social Welfare Officer / Collectorate Chennai",
        scheduleOrRule: "Annual Section 21 Report + Compulsory External Member",
        practitionerNote:
          "GCC global capability centres and enterprises with 10+ staff face steep Section 26 non-compliance penalties without verifiable IC minutes.",
      },
    ],
    ptSlabsTitle: "Greater Chennai Corporation (GCC) Half-Yearly Professional Tax Slabs",
    ptSlabs: [
      { slab: "Up to ₹21,000 (Half-Yearly Gross)", deduction: "Nil" },
      { slab: "₹21,001 – ₹30,000", deduction: "₹180 per half-year" },
      { slab: "₹30,001 – ₹45,000", deduction: "₹425 per half-year" },
      { slab: "₹45,001 – ₹60,000", deduction: "₹930 per half-year" },
      { slab: "₹60,001 – ₹75,000", deduction: "₹1,025 per half-year" },
      { slab: "Above ₹75,000", deduction: "₹1,250 per half-year (₹2,500/yr max)" },
    ],
    leadHeading: "Book Chennai Compliance & GCC PT Review",
    leadCta: "Request Chennai Compliance Audit",
    relatedLinks: [
      { label: "TN Shops & Establishments Guide", href: "/services/compliance-services/shops-and-establishments-act-compliance" },
      { label: "POSH IC Advisory", href: "/services/compliance-services/posh-compliance-and-ic-training" },
      { label: "Contractor CLRA Compliance", href: "/services/compliance-services/contractor-labour-clra-compliance" },
    ],
    localFaqs: [
      {
        q: "When is Greater Chennai Corporation Professional Tax due each year?",
        a: "Greater Chennai Corporation collects Professional Tax half-yearly rather than monthly: deductions for April–September (normally recovered from August salary) are payable by September 30, and October–March deductions (January salary) are payable by March 31.",
      },
      {
        q: "What is the Form Y and Form O requirement for IT offices along OMR and Guindy?",
        a: "Commercial and IT establishments in Chennai obtain registration online via Form Y under the Tamil Nadu Shops and Establishments Rules and maintain Form O half-yearly compliance/self-certification records alongside POSH IC and night-shift safety notifications.",
      },
      {
        q: "Does CLRA apply automatically in Ambattur and Oragadam manufacturing units?",
        a: "Yes. Under Tamil Nadu rules, both Principal Employers (Form I registration) and contractors (Form IV licensing) must register once threshold contract workman limits apply, backed by monthly TRRN challans to prevent Section 21 Principal Employer liability.",
      },
    ],
  },

  "hrms-and-payroll:hyderabad": {
    badge: "Telangana Payroll Compliance · HITEC City, Financial District & Genome Valley",
    headlineBluf:
      "Monthly payroll in Hyderabad follows Telangana's flat ₹200/month Professional Tax ceiling (max ₹2,400/year with no February catch-up spike) remitted via Form V on the TGCT portal by the 10th, paired with EPFO/ESIC ECRs by the 15th and TDS Challan 281 by the 7th — filings that TS-iPASS initial setup does NOT automate.",
    localDeskTitle: "Hyderabad & Telangana Payroll Automation (Headcount-Scaled Pricing)",
    localDeskSummary:
      "Fast-scaling SaaS firms, GCCs in HITEC City/Financial District, and pharma teams in Genome Valley/Balanagar often misconfigure Telangana PT with Maharashtra/West Bengal February equalization rules or rely solely on TS-iPASS Common Application Form registrations.",
    fieldExampleLabel: "TS-iPASS Clarification for New Hyderabad Entities",
    fieldExampleText:
      "TS-iPASS provides unified single-window setup approvals during plant or office incorporation, but it does not run recurring monthly filings. Your HR/finance team still needs automated monthly TGCT Form V returns (due 10th), EPF/ESIC ECRs (due 15th), and Telangana LWF annual returns (due Jan 31).",
    checklistTitle: "Hyderabad / Telangana Monthly & Annual Payroll Compliance Schedule",
    checklistRows: [
      {
        filing: "Telangana Professional Tax (Form V Return)",
        authority: "Telangana Commercial Taxes Dept. (tgct.gov.in)",
        scheduleOrRule: "Monthly by 10th of following month (NO February spike)",
        practitionerNote:
          "Flat maximum ₹200/month (₹2,400/year annual total). Configuring ₹2,500 February spikes causes erroneous employee deductions and Form V mismatches.",
      },
      {
        filing: "EPFO ECR & ESIC Monthly Remittance",
        authority: "EPFO Regional Office Hyderabad / ESIC Telangana",
        scheduleOrRule: "Monthly ECR lock by 10th · Statutory due date 15th",
        practitionerNote:
          "Includes Basic wage ceiling splits, UAN-Aadhaar KYC seeding, and ESIC ₹21,000 applicability checks across pharma & IT shift allowances.",
      },
      {
        filing: "Telangana Labour Welfare Fund (LWF)",
        authority: "Telangana Labour Welfare Board",
        scheduleOrRule: "Annual contribution due January 31 (Form D / G)",
        practitionerNote:
          "Applies to shops, establishments, and factories employing covered workers — missed January deadlines draw statutory interest.",
      },
      {
        filing: "TDS Salary Deductions (Challan 281 & Form 24Q)",
        authority: "Income Tax TRACES Portal",
        scheduleOrRule: "Monthly Challan 281 by 7th · Quarterly Form 24Q",
        practitionerNote:
          "Handles New vs Old Tax Regime projections, RSUs/ESOP perquisite TDS for HITEC City tech staff, and Form 16 generation.",
      },
    ],
    ptSlabsTitle: "Telangana Professional Tax Monthly Slabs (No February Spike)",
    ptSlabs: [
      { slab: "Up to ₹15,000 monthly gross", deduction: "Nil" },
      { slab: "₹15,001 – ₹20,000 monthly gross", deduction: "₹150 / month" },
      { slab: "Above ₹20,000 monthly gross", deduction: "₹200 / month (₹2,400/year total)" },
    ],
    leadHeading: "Get Headcount-Based Hyderabad Payroll Proposal",
    leadCta: "Calculate Hyderabad Payroll Quote",
    relatedLinks: [
      { label: "Managed Payroll Outsourcing", href: "/services/hrms-and-payroll/managed-payroll-outsourcing" },
      { label: "EPFO ₹25k Wage Ceiling Tool", href: "/tools/epfo-wage-ceiling-calculator" },
      { label: "Form 24Q & Form 16 Guide", href: "/resources/error-free-tds-salary-form-24q-e-filing-form-16" },
    ],
    localFaqs: [
      {
        q: "Does Telangana have a ₹300 February Professional Tax deduction like Maharashtra or West Bengal?",
        a: "No. Telangana Professional Tax stops at ₹200 per month (₹2,400 per financial year total) for employees earning above ₹20,000 monthly, with no February spike. Returns are filed in Form V by the 10th of each following month on tgct.gov.in.",
      },
      {
        q: "Does TS-iPASS Common Application Form (CAF) automate monthly PT, EPF, and ESIC returns?",
        a: "No. TS-iPASS handles initial single-window business registrations and clearances. Recurring monthly TGCT Form V returns, EPFO/ESIC ECR deposits, TDS Challan 281 payments, and annual Telangana LWF filings must be executed independently every cycle.",
      },
      {
        q: "How does Service Dial price payroll outsourcing for companies in HITEC City and Genome Valley?",
        a: "Our pricing scales transparently by active employee headcount band and multi-location statutory complexity, with a rapid 24–72 hour onboarding timeline and dedicated Telangana compliance sign-off.",
      },
    ],
  },

  "hrms-and-payroll:kolkata": {
    badge: "Kolkata & Barrackpore HQ Payroll Operations · Salt Lake Sector V, Rajarhat & Howrah",
    headlineBluf:
      "Service Dial runs managed payroll directly from our Greater Kolkata team (Barrackpore HQ & Salt Lake Sector V delivery) with a zero-disruption 10-day parallel shadow run — reconciling West Bengal Professional Tax (Act VI of 1979, ₹2,500/yr cap, Form III-A PTRC/PTEC), bi-annual WBLWF Form D (June 30 & Dec 31), EPF/ESIC ECRs, and Form 24Q.",
    localDeskTitle: "Direct Greater Kolkata Delivery + 10-Day Parallel Shadow-Run Guarantee",
    localDeskSummary:
      "Unlike generic pan-India vendors operating remotely from outside the state, Service Dial supports Sector V IT firms, Park Street offices, and Howrah/Dankuni plants directly from our West Bengal headquarters. Before switching live salary disbursements, we execute a 10-day parallel shadow payroll run to verify every rupee of WB PT, WBLWF, EPF, and Form 16 variance.",
    fieldExampleLabel: "10-Day Kolkata Payroll Handover Without Interrupting Salary Day",
    fieldExampleText:
      "Days 1–3: Master employee & attendance import + PTEC/PTRC & EPFO token mapping. Days 4–7: Parallel shadow run checking West Bengal Act VI of 1979 PT slabs, bonus equalization, and WBLWF flags against your prior CA/vendor sheet. Days 8–10: CFO variance sign-off and live bank disbursement file ready by the 25th.",
    checklistTitle: "West Bengal Statutory Payroll Compliance Matrix (Kolkata Desk)",
    checklistRows: [
      {
        filing: "West Bengal Professional Tax (PTRC Form III-A & PTEC)",
        authority: "Directorate of Commercial Taxes, West Bengal (wbcomtax.gov.in)",
        scheduleOrRule: "Monthly PTRC payment & annual Form III-A return (₹2,500/yr cap)",
        practitionerNote:
          "Tracks mid-year increments and annual bonus jumps across the ₹10k / ₹15k / ₹25k / ₹40k WB PT brackets without under-deduction demand notices.",
      },
      {
        filing: "West Bengal Labour Welfare Fund (WBLWF Form D)",
        authority: "West Bengal Labour Welfare Board (wblwb.org)",
        scheduleOrRule: "Bi-annual cycles ending June 30 & December 31 (Form D)",
        practitionerNote:
          "₹3 employee + ₹15 employer (₹18 per employee half-yearly) verified directly against active muster rolls across Salt Lake & industrial belts.",
      },
      {
        filing: "EPFO ECR, ESIC & WB Minimum Wages VDA",
        authority: "EPFO RO Kolkata / Howrah / Barrackpore & ESIC WB",
        scheduleOrRule: "Salary freeze 25th · EPF/ESIC deposit by 10th (ahead of 15th)",
        practitionerNote:
          "Monitors semi-annual West Bengal Zone A & B VDA revisions alongside EPFO ₹25,000 wage ceiling impacts.",
      },
      {
        filing: "TDS Form 24Q & Form 16 Part A/B",
        authority: "TRACES / Income Tax India",
        scheduleOrRule: "Challan 281 by 7th · Quarterly FVU-validated Form 24Q",
        practitionerNote:
          "Eliminates Section 201(1A) 1.5% monthly interest on investment-proof mismatches and full-and-final settlements.",
      },
    ],
    ptSlabsTitle: "West Bengal Professional Tax (Salary & Wage Earners) Monthly Slabs",
    ptSlabs: [
      { slab: "Up to ₹10,000 monthly gross", deduction: "Nil" },
      { slab: "₹10,001 – ₹15,000", deduction: "₹110 / month" },
      { slab: "₹15,001 – ₹25,000", deduction: "₹130 / month" },
      { slab: "₹25,001 – ₹40,000", deduction: "₹150 / month" },
      { slab: "Above ₹40,000", deduction: "₹200 / month (capped at ₹2,500/yr)" },
    ],
    leadHeading: "Start Your 10-Day Kolkata Shadow Payroll Run",
    leadCta: "Schedule Kolkata Shadow Run & Quote",
    relatedLinks: [
      { label: "WB Professional Tax Calculator", href: "/tools/wb-professional-tax-calculator" },
      { label: "WB PT 2026 Slabs & Form III-A Guide", href: "/resources/west-bengal-professional-tax-2026" },
      { label: "WBLWF Half-Yearly Form D Guide", href: "/resources/west-bengal-labour-welfare-fund" },
      { label: "Salt Lake Sector V Case Study", href: "/case-studies/it-services-payroll-migration-salt-lake" },
    ],
    localFaqs: [
      {
        q: "Where is Service Dial's Kolkata payroll team physically located?",
        a: "Service Dial Talent Management Private Limited is headquartered in Greater Kolkata (Barrackpore) with direct on-ground compliance and onboarding delivery across Salt Lake Sector V, New Town, Park Street, and Howrah industrial corridors.",
      },
      {
        q: "How does your 10-day parallel shadow payroll run in Kolkata work?",
        a: "During Days 1–10 before your first live salary payout with Service Dial, we mirror your existing payroll sheet in parallel, auditing every WB Professional Tax slab, WBLWF Form D deduction, EPFO/ESIC calculation, and Form 24Q TDS entry so you sign off with zero migration risk.",
      },
      {
        q: "Does Service Dial also handle WB PTEC, Form III-A PTRC, and WBLWF Form D filings?",
        a: "Yes. Every Kolkata payroll retainer includes monthly WB PTRC challans, annual Form III-A reconciliation, PTEC corporate director tax checks, and bi-annual WBLWF Form D submissions before the June 30 and December 31 cutoffs.",
      },
    ],
  },
};

export function getPriorityCityContent(
  serviceSlug: string,
  citySlug: string
): PriorityCityContent | undefined {
  return PRIORITY_CITY_CONTENT[`${serviceSlug}:${citySlug}`];
}
