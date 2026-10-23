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

export interface FoundingAuthorSubscriber {
  email: string;
  name: string;
  bookTitle: string;
  genre: string;
  offer: "blurb" | "seo";
  src?: string;
  leadRef?: string;
  utm?: Record<string, string | undefined>;
  ip?: string;
}

/** Unconfirmed is MailerLite's double opt-in state. The group must have double opt-in enabled. */
export function foundingAuthorMailerLiteBody(
  input: FoundingAuthorSubscriber & { groupId: string },
  mode: "full" | "name" = "full",
) {
  const utm = input.utm ?? {};
  const fields: Record<string, string> = { name: input.name.slice(0, 200) };
  if (mode === "full") {
    fields.book_title = input.bookTitle.slice(0, 200);
    fields.genre = input.genre.slice(0, 120);
    fields.offer = input.offer;
    if (input.src) fields.src = input.src.slice(0, 40);
    if (input.leadRef) fields.lead_ref = input.leadRef.slice(0, 120);
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const) {
      const value = utm[key];
      if (value) fields[key] = value.slice(0, 80);
    }
  }
  return {
    email: input.email.trim().toLowerCase(),
    fields,
    groups: [input.groupId],
    status: "unconfirmed" as const,
    ...(input.ip ? { ip_address: input.ip, optin_ip: input.ip } : {}),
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

/**
 * Adds a founding author as unconfirmed so MailerLite sends the confirmation email.
 * Unknown custom fields are retried with the name only. Status stays unconfirmed.
 */
export async function addFoundingAuthorSubscriber(
  input: FoundingAuthorSubscriber,
): Promise<{ ok: boolean; skipped?: string; status?: number }> {
  const apiKey = process.env.MAILERLITE_API_KEY;
  const groupId = process.env.MAILERLITE_FOUNDING_AUTHORS_GROUP_ID;
  if (!apiKey) return { ok: false, skipped: "MAILERLITE_API_KEY is not set" };
  if (!groupId) return { ok: false, skipped: "MAILERLITE_FOUNDING_AUTHORS_GROUP_ID is not set" };

  const post = (mode: "full" | "name") =>
    fetch("https://connect.mailerlite.com/api/subscribers", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(foundingAuthorMailerLiteBody({ ...input, groupId }, mode)),
    });

  const first = await post("full");
  if (first.status === 422) {
    const second = await post("name");
    return { ok: second.ok, status: second.status };
  }
  return { ok: first.ok, status: first.status };
}

/** Dedicated Netherfiend group when set, otherwise the reader group. */
export function netherfiendGroupId(): string | null {
  return process.env.MAILERLITE_NETHERFIEND_GROUP_ID?.trim() || process.env.MAILERLITE_READER_GROUP_ID?.trim() || null;
}

export function netherfiendListOpen(): boolean {
  return Boolean(process.env.MAILERLITE_API_KEY?.trim() && netherfiendGroupId());
}

/** Double opt-in. Status stays unconfirmed so MailerLite sends the confirmation letter. The group must have double opt-in on. */
export async function addUnconfirmedSubscriber(input: {
  email: string;
  name: string;
  groupId: string | null | undefined;
  fields?: Record<string, string>;
}): Promise<{ ok: boolean; skipped?: string; status?: number }> {
  const apiKey = process.env.MAILERLITE_API_KEY;
  if (!apiKey) return { ok: false, skipped: "MAILERLITE_API_KEY is not set" };
  if (!input.groupId) return { ok: false, skipped: "MailerLite group id is not set" };
  const fields: Record<string, string> = { name: input.name.slice(0, 200) };
  for (const [key, value] of Object.entries(input.fields ?? {})) {
    if (value) fields[key] = value.slice(0, 200);
  }
  const response = await fetch("https://connect.mailerlite.com/api/subscribers", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      email: input.email.trim().toLowerCase(),
      fields,
      groups: [input.groupId],
      status: "unconfirmed",
    }),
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
