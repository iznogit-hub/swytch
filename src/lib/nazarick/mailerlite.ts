import { createHmac } from "crypto";

export interface MailerLiteUpsert {
  email: string;
  groupId: string | null;
  fields: Record<string, string>;
}

export function mailerLitePayload(input: MailerLiteUpsert) {
  return {
    email: input.email,
    fields: input.fields,
    groups: input.groupId ? [input.groupId] : [],
    status: "active" as const,
  };
}

export function verifyMailerLiteWebhook(rawBody: string, signatureHeader: string | null): boolean {
  const secret = process.env.MAILERLITE_WEBHOOK_SECRET;
  if (!secret || !signatureHeader || !rawBody) return false;
  const signature = signatureHeader.replace(/^sha256=/, "").trim();
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  if (signature.length !== expected.length) return false;
  let mismatch = 0;
  for (let i = 0; i < signature.length; i++) mismatch |= signature.charCodeAt(i) ^ expected.charCodeAt(i);
  return mismatch === 0;
}

/**
 * Upsert on confirm. Failures are recorded by the caller. No send happens here.
 * Welcome steps stay in the approval queue.
 */
export async function upsertMailerLiteSubscriber(input: MailerLiteUpsert): Promise<{ ok: boolean; skipped?: string; status?: number }> {
  const apiKey = process.env.MAILERLITE_API_KEY;
  if (!apiKey) return { ok: false, skipped: "MAILERLITE_API_KEY is not set" };
  if (!input.groupId) return { ok: false, skipped: "MailerLite group id is not set" };
  const response = await fetch("https://connect.mailerlite.com/api/subscribers", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(mailerLitePayload(input)),
  });
  return { ok: response.ok, status: response.status };
}

export async function createEmptyAutomationDraft(name: string): Promise<{ ok: boolean; skipped?: string }> {
  const apiKey = process.env.MAILERLITE_API_KEY;
  if (!apiKey) return { ok: false, skipped: "MAILERLITE_API_KEY is not set" };
  const response = await fetch("https://connect.mailerlite.com/api/automations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ name }),
  });
  return { ok: response.ok };
}
