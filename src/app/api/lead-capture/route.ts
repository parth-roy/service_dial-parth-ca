import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import { LeadInquiry } from "@/models/Conversion";
import { syncLeadToGoogleSheets } from "@/lib/sheetsSync";
import { assignLeadOwner } from "@/lib/leadRouting";
import fs from "node:fs/promises";
import path from "node:path";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 8;
const ipHits = new Map<string, { count: number; expiresAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = ipHits.get(ip);
  if (!prev || now > prev.expiresAt) {
    ipHits.set(ip, { count: 1, expiresAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (prev.count >= RATE_MAX) return true;
  prev.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      fullName,
      phone,
      contactNumber,
      email,
      businessEmail,
      company,
      companyName,
      channel = "WhatsApp",
      service = "HRMS & Payroll Management",
      headcount,
      timeline,
      city,
      message,
      sourceUrl,
      dpdpConsent = true,
      utmParams,
    } = body;

    const cleanName = (name || fullName || "").trim();
    const cleanPhone = (phone || contactNumber || "").replace(/\s+/g, "").trim();
    const cleanEmail = (email || businessEmail || "").trim();
    const cleanCompany = (company || companyName || "").trim();
    const cleanService = (service || "HRMS & Payroll Management").trim();
    const cleanHeadcount = (headcount || "").trim();
    const cleanTimeline = (timeline || "Immediate").trim();
    const cleanCity = (city || "").trim();
    const cleanMessage = (message || "").trim();

    if (!cleanPhone && !cleanEmail) {
      return NextResponse.json(
        {
          success: false,
          saved: false,
          error: "A valid phone number or email address is required.",
        },
        { status: 400 }
      );
    }

    const cleanChannel: "WhatsApp" | "Call" | "Email" | "Direct Form" =
      channel === "Call" || channel === "Phone"
        ? "Call"
        : channel === "Email" || channel === "mail"
        ? "Email"
        : channel === "Direct Form"
        ? "Direct Form"
        : "WhatsApp";

    // Extract client IP and User Agent for DPDP compliance audit trail
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ipAddress = forwardedFor
      ? forwardedFor.split(",")[0].trim()
      : request.headers.get("x-real-ip") || "127.0.0.1";
    const userAgent = request.headers.get("user-agent") || "unknown";

    if (isRateLimited(ipAddress)) {
      return NextResponse.json(
        {
          success: false,
          saved: false,
          error: "Too many submissions from your connection. Please try again in a minute or call +91 87778 64949.",
        },
        { status: 429 }
      );
    }

    const routing = assignLeadOwner({
      service: cleanService,
      city: cleanCity,
      headcount: cleanHeadcount,
      timeline: cleanTimeline,
    });

    const leadId = `SD-${Date.now().toString(36).toUpperCase()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const leadPayload = {
      leadId,
      contactChannel: cleanChannel,
      submittedInformation: {
        name: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        company: cleanCompany,
        service: cleanService,
        city: cleanCity,
        headcount: cleanHeadcount,
        message: cleanMessage,
        assignedDesk: routing.desk,
        slaTarget: routing.slaTarget,
        sourceUrl: sourceUrl || "https://servicedialtm.com",
      },
      serviceContext: cleanCity ? `${cleanService} (${cleanCity})` : cleanService,
      consentProvenance: {
        optInTimestamp: new Date(),
        termsVersion: "DPDP-2023-V1.0",
        dpdpConsentGiven: Boolean(dpdpConsent),
        ipAddress,
        userAgent,
      },
      utmParams: utmParams || {},
      priorityLevel: routing.priorityLevel,
      intakeStatus: "New" as const,
    };

    // ── 1. Persist to MongoDB with Failover Recovery ─────────────────────────
    let dbSaved = false;
    let fileSaved = false;

    try {
      await dbConnect();
      await LeadInquiry.create(leadPayload);
      dbSaved = true;
      console.log(`[Service Dial DB] Lead ${leadId} persisted to MongoDB.`);
    } catch (dbErr) {
      console.error("[Service Dial DB Error - Writing to Failover File]", dbErr);
      try {
        const failoverDir = path.join(process.cwd(), ".failover_leads");
        await fs.mkdir(failoverDir, { recursive: true });
        const filePath = path.join(failoverDir, "lead_inquiries.jsonl");
        await fs.appendFile(
          filePath,
          JSON.stringify({ ...leadPayload, recordedAt: new Date().toISOString() }) + "\n",
          "utf-8"
        );
        fileSaved = true;
        console.log(`[Service Dial Failover] Lead ${leadId} archived locally.`);
      } catch (fileErr) {
        console.error("[Service Dial Failover File Write Error]", fileErr);
      }
    }

    // ── 2. Explicit 4-Channel Google Sheets Routing + Retry Verification ─────
    const targetSheet =
      cleanChannel === "Direct Form"
        ? "Website_Form_Leads"
        : cleanChannel === "Call"
        ? "Call_Leads"
        : cleanChannel === "Email"
        ? "Email_Leads"
        : "WhatsApp_Leads";

    const sheetResult = await syncLeadToGoogleSheets({
      sheet: targetSheet,
      leadId,
      channel: cleanChannel,
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      company: cleanCompany,
      service: cleanCity ? `${cleanService} — ${cleanCity}` : cleanService,
      timeline: cleanTimeline,
      headcount: cleanHeadcount,
      priority: routing.priorityLevel,
      message: `${cleanMessage} [Desk: ${routing.desk} | SLA: ${routing.slaTarget}]`.trim(),
      sourceUrl: sourceUrl || "https://servicedialtm.com",
      dpdpConsent: Boolean(dpdpConsent),
    });

    const durablySaved = dbSaved || fileSaved || sheetResult.ok;

    if (!durablySaved) {
      console.error("[CRITICAL: Lead persistence failed across DB, failover file, and Sheets]", {
        leadId,
        channel: cleanChannel,
      });
      return NextResponse.json(
        {
          success: false,
          saved: false,
          error:
            "Unable to save your request right now. Please call +91 87778 64949 or email connect@servicedialtm.com.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      saved: true,
      storage: {
        db: dbSaved,
        failover: fileSaved,
        sheets: sheetResult.ok,
        targetSheet,
      },
      leadId,
      channel: cleanChannel,
      desk: routing.desk,
      slaTarget: routing.slaTarget,
      message: "Lead inquiry captured successfully.",
    });
  } catch (error: unknown) {
    console.error("[Lead Capture API Error]:", error);
    return NextResponse.json(
      {
        success: false,
        saved: false,
        error:
          "Failed to process inquiry. Please call +91 87778 64949 or email connect@servicedialtm.com.",
      },
      { status: 500 }
    );
  }
}
