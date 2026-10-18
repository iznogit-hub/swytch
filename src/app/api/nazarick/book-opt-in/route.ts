import { NextResponse } from "next/server";
import { parseBookOptIn } from "@/lib/storefront/book-opt-in";

export const dynamic = "force-dynamic";

const GROUP_NAME = "Netherfiend Founding Authors";

/**
 * TODO(MailerLite): subscribe the reader with double opt-in ON.
 *
 * Do not call MailerLite from this stub. When the desk is opened, POST
 * https://connect.mailerlite.com/api/subscribers with:
 *   Authorization: Bearer ${process.env.MAILERLITE_API_KEY}
 *   {
 *     email, fields: { name, src, utm_source, utm_medium, utm_campaign },
 *     groups: [process.env.MAILERLITE_FOUNDING_AUTHORS_GROUP_ID],
 *     status: "unconfirmed"
 *   }
 * The public list name is Netherfiend Founding Authors. Double opt-in must
 * be enabled on that group. The group id stays in
 * MAILERLITE_FOUNDING_AUTHORS_GROUP_ID. Never hardcode the key or the id.
 */
async function readFields(request: Request): Promise<Record<string, string>> {
  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    return Object.fromEntries(Object.entries(body).map(([key, value]) => [key, typeof value === "string" ? value : ""]));
  }
  const form = await request.formData();
  return Object.fromEntries(
    ["name", "email", "src", "utm_source", "utm_medium", "utm_campaign", "company"].map((key) => [
      key,
      typeof form.get(key) === "string" ? String(form.get(key)) : "",
    ]),
  );
}

export async function POST(request: Request) {
  const apiKey = process.env.MAILERLITE_API_KEY;
  const groupId = process.env.MAILERLITE_FOUNDING_AUTHORS_GROUP_ID;
  const contentType = request.headers.get("content-type") || "";
  const asForm = !contentType.includes("application/json");
  const fields = await readFields(request);

  if (fields.company) {
    if (asForm) return NextResponse.redirect(new URL("/netherfiend?received=1#opt-in", request.url), 303);
    return NextResponse.json({ ok: true, status: "stub" });
  }

  const parsed = parseBookOptIn(fields);
  if (!parsed.ok) {
    if (asForm) return NextResponse.redirect(new URL("/netherfiend?error=1#opt-in", request.url), 303);
    return NextResponse.json({ error: "Check the name and email." }, { status: 400 });
  }

  // Held until the TODO above sends this payload to MailerLite. Do not log it.
  void parsed.value;
  const ready = Boolean(apiKey && groupId);

  if (asForm) return NextResponse.redirect(new URL("/netherfiend?received=1#opt-in", request.url), 303);
  return NextResponse.json({
    ok: true,
    status: "stub",
    todo: `MailerLite is not called. Intended group: ${GROUP_NAME}. Double opt-in: on.`,
    configured: ready,
  });
}
