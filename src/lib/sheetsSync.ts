export interface SheetsLeadPayload {
  sheet: "WhatsApp_Leads" | "Call_Leads" | "Email_Leads" | "Website_Form_Leads";
  leadId: string;
  channel?: string;
  name?: string;
  phone?: string;
  email?: string;
  company?: string;
  service?: string;
  timeline?: string;
  headcount?: string;
  priority?: string;
  message?: string;
  sourceUrl?: string;
  dpdpConsent: boolean;
}

export interface SheetsSyncResult {
  configured: boolean;
  ok: boolean;
  status?: number;
  error?: string;
}

/**
 * Posts a lead record to the Google Apps Script webhook with bounded retries
 * and response body validation so sync failures are surfaced rather than swallowed.
 */
export async function syncLeadToGoogleSheets(
  payload: SheetsLeadPayload,
  maxRetries = 2
): Promise<SheetsSyncResult> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl || !webhookUrl.startsWith("http")) {
    return { configured: false, ok: false };
  }

  let lastError = "Unknown webhook error";
  let lastStatus: number | undefined;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(5000),
      });
      lastStatus = res.status;

      const text = await res.text();
      let parsed: Record<string, unknown> | null = null;
      try {
        parsed = text ? (JSON.parse(text) as Record<string, unknown>) : null;
      } catch {
        parsed = null;
      }

      const appFailed =
        parsed !== null &&
        (parsed.success === false ||
          parsed.ok === false ||
          parsed.status === "error" ||
          Boolean(parsed.error));

      if (res.ok && !appFailed) {
        return { configured: true, ok: true, status: res.status };
      }

      lastError =
        (parsed?.error as string) ||
        (parsed?.message as string) ||
        `HTTP ${res.status}`;
    } catch (err: unknown) {
      lastError = err instanceof Error ? err.message : String(err);
    }

    if (attempt < maxRetries) {
      await new Promise((resolve) => setTimeout(resolve, 350 * attempt));
    }
  }

  console.error("[ALERT: Google Sheets Lead Sync Failed]", {
    leadId: payload.leadId,
    sheet: payload.sheet,
    status: lastStatus,
    error: lastError,
  });

  return { configured: true, ok: false, status: lastStatus, error: lastError };
}
