export interface PracticeDeskAssignment {
  desk: string;
  owner: string;
  slaTarget: string;
  priorityLevel: "URGENT_SLA_72H" | "STANDARD_ENTERPRISE" | "STRATEGIC_PLANNING";
}

export function assignLeadOwner(params: {
  service?: string;
  city?: string;
  headcount?: string;
  timeline?: string;
}): PracticeDeskAssignment {
  const svc = (params.service || "").toLowerCase();
  const city = (params.city || "").trim();
  const headcount = (params.headcount || "").toLowerCase();
  const timeline = (params.timeline || "").toLowerCase();
  const citySuffix = city ? ` (${city})` : "";

  const isLargeAccount =
    headcount.includes("200") ||
    headcount.includes("1000") ||
    timeline.includes("urgent");

  // 1. B2C & Micro-MSME Express Tax / Property TDS Filings Desk
  if (
    svc.includes("itr") ||
    svc.includes("26qb") ||
    svc.includes("property tds") ||
    svc.includes("tax notice") ||
    svc.includes("vpob") ||
    svc.includes("e-commerce gst") ||
    svc.includes("udyam") ||
    svc.includes("proprietorship") ||
    svc.includes("business registration")
  ) {
    return {
      desk: `B2C Express Tax & Registration Desk${citySuffix}`,
      owner: "Express Tax & E-Filing Specialist",
      slaTarget: "Same-Day WhatsApp & Checklist (Within 2 Hours)",
      priorityLevel: isLargeAccount ? "URGENT_SLA_72H" : "STANDARD_ENTERPRISE",
    };
  }

  // 2. IP & Trademark Prosecution Desk
  if (
    svc.includes("trademark") ||
    svc.includes("tm-a") ||
    svc.includes("class ") ||
    svc.includes("section 9") ||
    svc.includes("section 11") ||
    svc.includes("hearing") ||
    svc.includes("opposition") ||
    svc.includes("ip ")
  ) {
    return {
      desk: `IP & Trademark Prosecution Desk${citySuffix}`,
      owner: "Registered Trade Marks Counsel Desk",
      slaTarget: "Within 2 Hours (Rule 33 Statutory Deadline Check)",
      priorityLevel: "URGENT_SLA_72H",
    };
  }

  // 3. Corporate Taxation, GST Retainer & DRC-01 Notice Defense Desk
  if (
    svc.includes("gst") ||
    svc.includes("drc") ||
    svc.includes("44ab") ||
    svc.includes("tax audit") ||
    svc.includes("tds") ||
    svc.includes("roc") ||
    svc.includes("mca") ||
    svc.includes("taxation")
  ) {
    return {
      desk: `Corporate Taxation & GST Notice Desk${citySuffix}`,
      owner: "Direct & Indirect Tax Compliance Lead",
      slaTarget: "Within 4 Hours (GST/Income Tax Assessment Review)",
      priorityLevel: "URGENT_SLA_72H",
    };
  }

  // 4. Outsourced Accounts Department, Virtual CFO & Audit Desk
  if (
    svc.includes("account") ||
    svc.includes("bookkeeping") ||
    svc.includes("tally") ||
    svc.includes("zoho") ||
    svc.includes("cfo") ||
    svc.includes("audit") ||
    svc.includes("caro") ||
    svc.includes("r2r") ||
    svc.includes("43b") ||
    svc.includes("finance")
  ) {
    return {
      desk: `Accounts Department & Virtual CFO Desk${citySuffix}`,
      owner: "Virtual CMA & Finance Operations Lead",
      slaTarget: "Within 4 Hours (Bilateral NDA Engagement)",
      priorityLevel: isLargeAccount || svc.includes("43b") ? "URGENT_SLA_72H" : "STANDARD_ENTERPRISE",
    };
  }

  // 5. Payroll, Labour Compliance, DISH & CLRA Staffing Desk
  return {
    desk: `Payroll, Statutory Compliance & Staffing Desk${citySuffix}`,
    owner: "Multi-State Compliance & HR Advisory Lead",
    slaTarget: isLargeAccount ? "Within 4 Hours (Priority Enterprise)" : "Within 12 Hours",
    priorityLevel: timeline.includes("strategic")
      ? "STRATEGIC_PLANNING"
      : isLargeAccount
      ? "URGENT_SLA_72H"
      : "STANDARD_ENTERPRISE",
  };
}
