"use server";

import dbConnect from "@/lib/mongodb";
import { LeadInquiry } from "@/models/Conversion";
import { syncLeadToGoogleSheets } from "@/lib/sheetsSync";
import { headers } from "next/headers";
import fs from "node:fs/promises";
import path from "node:path";

export interface ContactSubmissionState {
  success: boolean;
  saved?: boolean;
  message?: string;
  leadId?: string;
  priorityLevel?: "URGENT_SLA_72H" | "STANDARD_ENTERPRISE" | "STRATEGIC_PLANNING";
  error?: string;
}

export async function submitContactLead(
  formData: FormData
): Promise<ContactSubmissionState> {
  try {
    const name = (formData.get("name") as string)?.trim() || "";
    const company = (formData.get("company") as string)?.trim() || "";
    const email = (formData.get("email") as string)?.trim() || "";
    const phone = (formData.get("phone") as string)?.trim() || "";
    const service = (formData.get("service") as string)?.trim() || "";
    const operatingCity = (formData.get("city") as string)?.trim() || "";
    const timeline = (formData.get("timeline") as string)?.trim() || "15_30_days";
    const headcount = (formData.get("headcount") as string)?.trim() || "10_50";
    const message = (formData.get("message") as string)?.trim() || "";

    // DPDP & Attribution fields
    const dpdpConsent =
      formData.get("dpdp_consent") === "true" || formData.get("dpdp_consent") === "on";
    const termsVersion = (formData.get("terms_version") as string)?.trim() || "DPDP-2023-V1.0";
    const utmSource = (formData.get("utm_source") as string)?.trim() || "";
    const utmMedium = (formData.get("utm_medium") as string)?.trim() || "";
    const utmCampaign = (formData.get("utm_campaign") as string)?.trim() || "";
    const utmTerm = (formData.get("utm_term") as string)?.trim() || "";
    const utmContent = (formData.get("utm_content") as string)?.trim() || "";
    const referrer = (formData.get("referrer") as string)?.trim() || "";

    const isIndividualOrIp =
      headcount === "1_10" || service.toLowerCase().includes("trademark");

    // Validation: Allow individuals/IP filers to omit company name
    if (!name || (!isIndividualOrIp && !company) || !email || !service || !message) {
      return {
        success: false,
        saved: false,
        error: isIndividualOrIp
          ? "Please complete your Name, Email, Service, and Requirement details."
          : "Please complete all required fields (Name, Company, Work Email, Service, and Details).",
      };
    }

    if (!dpdpConsent) {
      return {
        success: false,
        saved: false,
        error: "DPDP Act 2023 statutory consent is required to process inquiries.",
      };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return {
        success: false,
        saved: false,
        error: "Please provide a valid email address.",
      };
    }

    // Lead Qualification Scoring
    let priority: "URGENT_SLA_72H" | "STANDARD_ENTERPRISE" | "STRATEGIC_PLANNING" =
      "STANDARD_ENTERPRISE";

    if (timeline === "urgent_72h" || headcount === "200_1000" || headcount === "1000_plus") {
      priority = "URGENT_SLA_72H";
    } else if (timeline === "strategic_planning") {
      priority = "STRATEGIC_PLANNING";
    }

    const leadId = `SD-${Date.now().toString(36).toUpperCase()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const headerList = await headers();
    const forwardedFor = headerList.get("x-forwarded-for");
    const ipAddress = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";
    const userAgent = headerList.get("user-agent") || "unknown";

    const leadPayload = {
      leadId,
      contactChannel: "Direct Form" as const,
      submittedInformation: {
        name,
        company: company || "Individual / Proprietor",
        email,
        phone,
        service,
        operatingCity,
        timeline,
        headcount,
        message,
      },
      serviceContext: operatingCity ? `${service} (${operatingCity})` : service,
      consentProvenance: {
        optInTimestamp: new Date(),
        termsVersion,
        dpdpConsentGiven: true,
        ipAddress,
        userAgent,
      },
      utmParams: {
        source: utmSource || undefined,
        medium: utmMedium || undefined,
        campaign: utmCampaign || undefined,
        term: utmTerm || undefined,
        content: utmContent || undefined,
        referrer: referrer || undefined,
      },
      priorityLevel: priority,
      intakeStatus: "New" as const,
    };

    // Persist to MongoDB or Failover File
    let dbSaved = false;
    let fileSaved = false;

    try {
      await dbConnect();
      await LeadInquiry.create(leadPayload);
      dbSaved = true;
      console.log(`[Service Dial DB] Lead ${leadId} persisted to MongoDB.`);
    } catch (dbErr) {
      console.error("[Service Dial DB Persistence Error - Failover Active]", dbErr);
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

    // Forward to Google Sheets Webhook (Website_Form_Leads tab) with verified response
    const sheetResult = await syncLeadToGoogleSheets({
      sheet: "Website_Form_Leads",
      leadId,
      name,
      company: company || "Individual / Proprietor",
      email,
      phone,
      service: operatingCity ? `${service} — ${operatingCity}` : service,
      timeline,
      headcount,
      priority,
      message,
      sourceUrl: referrer || "https://servicedialtm.com/contact",
      dpdpConsent: true,
    });

    const durablySaved = dbSaved || fileSaved || sheetResult.ok;

    if (!durablySaved) {
      console.error("[CRITICAL: /contact lead save failed across all sinks]", { leadId });
      return {
        success: false,
        saved: false,
        error:
          "We could not securely store your inquiry right now. Please contact us directly at connect@servicedialtm.com or +91 87778 64949.",
      };
    }

    return {
      success: true,
      saved: true,
      leadId,
      priorityLevel: priority,
      message:
        "Your requirement has been securely submitted under our bilateral NDA and DPDP Act data protection standards. An executive consultant will reach out within 24 hours.",
    };
  } catch (err) {
    console.error("[Contact Form Server Action Error]", err);
    return {
      success: false,
      saved: false,
      error:
        "An unexpected server error occurred. Please contact us directly at connect@servicedialtm.com or +91 87778 64949.",
    };
  }
}
