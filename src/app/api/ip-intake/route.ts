import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import { ConversionIntent, LeadInquiry } from "@/models/Conversion";
import { syncLeadToGoogleSheets } from "@/lib/sheetsSync";

/**
 * Records click/interaction telemetry as a ConversionIntent only.
 * Creates a LeadInquiry row ONLY when actual contact information (email or phone) is submitted.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      sessionId,
      assetSlug,
      eventType = "WhatsApp_Click",
      contactChannel = "WhatsApp",
      submittedInformation,
      serviceContext,
    } = body;

    if (!assetSlug) {
      return NextResponse.json(
        { success: false, saved: false, error: "assetSlug is required" },
        { status: 400 }
      );
    }

    const effectiveSessionId =
      sessionId || `sess_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

    const info =
      submittedInformation && typeof submittedInformation === "object"
        ? (submittedInformation as Record<string, unknown>)
        : {};
    const cleanPhone = String(info.phone || info.contactNumber || "").trim();
    const cleanEmail = String(info.email || info.businessEmail || "").trim();
    const cleanName = String(info.name || info.fullName || "").trim();
    const hasUsableContact = Boolean(cleanPhone || cleanEmail);

    let intentId = null;
    let leadId: string | undefined;

    try {
      await dbConnect();

      // 1. Always record passive channel click context strictly as ConversionIntent
      const intentDoc = await ConversionIntent.create({
        sessionId: effectiveSessionId,
        assetSlug,
        eventType,
        clickedAt: new Date(),
      });
      intentId = intentDoc._id;

      // 2. Only create a LeadInquiry when a real reachable contact (phone or email) exists
      if (hasUsableContact) {
        leadId = `SD-IP-${Date.now().toString(36).toUpperCase()}-${Math.floor(
          1000 + Math.random() * 9000
        )}`;

        await LeadInquiry.create({
          leadId,
          contactChannel: contactChannel || "Direct Form",
          submittedInformation: info,
          serviceContext: serviceContext || assetSlug,
          consentProvenance: {
            optInTimestamp: new Date(),
            termsVersion: "DPDP-2023-V1.0",
            dpdpConsentGiven: true,
          },
          intakeStatus: "New",
          intentId: intentDoc._id,
        });

        await syncLeadToGoogleSheets({
          sheet: contactChannel === "WhatsApp" ? "WhatsApp_Leads" : "Website_Form_Leads",
          leadId,
          channel: contactChannel,
          name: cleanName,
          company: String(info.company || ""),
          email: cleanEmail,
          phone: cleanPhone,
          service: serviceContext || "Trademark & IP Legal Protection",
          timeline: "Immediate",
          headcount: String(info.headcount || "1-10 Employees"),
          priority: "STANDARD_ENTERPRISE",
          message: `[IP Intake] Asset: ${assetSlug}. Details: ${JSON.stringify(info)}`,
          sourceUrl: `https://servicedialtm.com${assetSlug}`,
          dpdpConsent: true,
        });
      }
    } catch (dbError) {
      console.error("[IP Intake DB Telemetry Notice]:", dbError);
      return NextResponse.json({
        success: true,
        intentLogged: false,
        leadSaved: false,
        sessionId: effectiveSessionId,
      });
    }

    return NextResponse.json({
      success: true,
      intentLogged: true,
      leadSaved: Boolean(leadId),
      leadId,
      intentId,
      sessionId: effectiveSessionId,
    });
  } catch (error) {
    console.error("[IP Intake Request Error]:", error);
    return NextResponse.json(
      { success: false, intentLogged: false, error: "Malformed telemetry payload" },
      { status: 400 }
    );
  }
}
