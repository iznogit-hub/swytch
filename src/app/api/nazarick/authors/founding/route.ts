import { NextResponse } from "next/server";
import { isDisposableEmail } from "@/lib/nazarick/arc";
import { nazarickDb } from "@/lib/nazarick/db";
import { featureEnabled } from "@/lib/nazarick/flags";
import { addFoundingAuthorSubscriber } from "@/lib/nazarick/mailerlite";
import { rateLimit } from "@/lib/nazarick/rate";
import { FOUNDING_CONSENT_TEXT, foundingAuthorSchema } from "@/lib/nazarick/schemas";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_AGENCY_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`founding:${ip}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many signups." }, { status: 429 });
  }
  const body = await request.json().catch(() => null);
  const parsed = foundingAuthorSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Check the form." }, { status: 400 });
  if (parsed.data.companyWebsite) return NextResponse.json({ ok: true });
  if (Date.now() - parsed.data.formStartedAt < 3000) {
    return NextResponse.json({ error: "Form submitted too quickly." }, { status: 400 });
  }
  if (isDisposableEmail(parsed.data.email)) {
    return NextResponse.json({ error: "Use a personal email address." }, { status: 400 });
  }

  const email = parsed.data.email.trim().toLowerCase();
  const src = parsed.data.src?.trim() || undefined;
  const leadRef = parsed.data.ref?.trim() || undefined;
  let mailer: { ok: boolean; skipped?: string; status?: number };
  try {
    mailer = await addFoundingAuthorSubscriber({
      email,
      name: parsed.data.name,
      bookTitle: parsed.data.bookTitle,
      genre: parsed.data.genre,
      offer: parsed.data.offer,
      src,
      leadRef,
      utm: parsed.data.utm,
      ip: ip === "local" ? undefined : ip,
    });
  } catch {
    mailer = { ok: false, skipped: "MailerLite request failed" };
  }

  const meta = {
    name: parsed.data.name,
    email,
    bookTitle: parsed.data.bookTitle,
    genre: parsed.data.genre,
    offer: parsed.data.offer,
    src: src ?? null,
    ref: leadRef ?? null,
    consentText: FOUNDING_CONSENT_TEXT,
    mailerlite: mailer.ok ? "unconfirmed" : mailer.skipped ?? `status ${mailer.status ?? "error"}`,
  };

  try {
    const db = nazarickDb();
    await db.nzEvent.create({
      data: {
        type: mailer.ok ? "founding_author_optin" : "founding_author_optin_failed",
        utm: parsed.data.utm,
        meta,
      },
    });
    if (!mailer.ok) {
      await db.nzSyncFailure.create({
        data: {
          payload: { email, offer: parsed.data.offer, src: src ?? null, ref: leadRef ?? null },
          error: mailer.skipped ?? `MailerLite status ${mailer.status ?? "unknown"}`,
        },
      });
    }
  } catch {
    if (mailer.ok) return NextResponse.json({ ok: true, status: "unconfirmed", saved: false });
    return NextResponse.json({ error: "Could not save." }, { status: 500 });
  }

  if (!mailer.ok) {
    return NextResponse.json(
      { error: "We saved your request, but the confirmation email could not be sent. Try again in a few minutes." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true, status: "unconfirmed" });
}
