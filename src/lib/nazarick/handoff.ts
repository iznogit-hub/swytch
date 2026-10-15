import { createHmac, randomBytes } from "crypto";

export interface HandoffResult {
  status: "stubbed" | "accepted" | "rejected";
  reference: string;
  message: string;
}

export function handoffReference(): string {
  return `NZ-${randomBytes(4).toString("hex").toUpperCase()}`;
}

export function signHandoffBody(body: string, secret: string): string {
  return createHmac("sha256", secret).update(body).digest("hex");
}

/**
 * New Nazarick-only orders leave this app here.
 * Existing Swytch module routes are not called and not disabled.
 */
export async function handOffToBots(payload: unknown): Promise<HandoffResult> {
  const reference = handoffReference();
  const url = process.env.NAZARICK_BOT_WEBHOOK_URL?.trim();
  const secret = process.env.NAZARICK_BOT_WEBHOOK_SECRET?.trim();
  if (!url || !secret) {
    return {
      status: "stubbed",
      reference,
      message:
        "The guardian webhook is not configured. This order was not sent and nothing in the hall was executed. Set NAZARICK_BOT_WEBHOOK_URL and NAZARICK_BOT_WEBHOOK_SECRET.",
    };
  }

  const body = JSON.stringify({
    reference,
    source: "nazarick-storefront",
    sentAt: new Date().toISOString(),
    payload,
  });

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-nazarick-signature": signHandoffBody(body, secret),
    },
    body,
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    return {
      status: "rejected",
      reference,
      message: `The guardian hall rejected the order (${response.status}). Nothing else was run in this app.`,
    };
  }

  return {
    status: "accepted",
    reference,
    message: "The order is with the guardians. Progress will appear in the portal when they write it back.",
  };
}
