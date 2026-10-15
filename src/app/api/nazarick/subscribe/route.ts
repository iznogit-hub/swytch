import { NextResponse } from "next/server";
import { isDisposableEmail } from "@/lib/nazarick/arc";
import { startSubscribe } from "@/lib/nazarick/delivery";
import { featureEnabled } from "@/lib/nazarick/flags";
import { rateLimit } from "@/lib/nazarick/rate";
import { subscribeSchema } from "@/lib/nazarick/schemas";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_CHAPTERS_ENABLED")) {
    return NextResponse.json({ error: "Chapter pages are off." }, { status: 404 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`sub:${ip}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many signups." }, { status: 429 });
  }
  const body = await request.json().catch(() => null);
  const parsed = subscribeSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Check the form." }, { status: 400 });
  if (parsed.data.companyWebsite) return NextResponse.json({ ok: true });
  if (Date.now() - parsed.data.formStartedAt < 3000) {
    return NextResponse.json({ error: "Form submitted too quickly." }, { status: 400 });
  }
  if (isDisposableEmail(parsed.data.email)) {
    return NextResponse.json({ error: "Use a personal email address." }, { status: 400 });
  }
  const turnstile = process.env.TURNSTILE_SECRET_KEY;
  if (turnstile) {
    const token = typeof body?.turnstileToken === "string" ? body.turnstileToken : "";
    const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: turnstile, response: token, remoteip: ip }),
    });
    const result = (await verify.json()) as { success?: boolean };
    if (!result.success) return NextResponse.json({ error: "Captcha failed." }, { status: 400 });
  }
  const result = await startSubscribe({
    bookSlug: parsed.data.bookSlug,
    email: parsed.data.email,
    consentText: parsed.data.consentText,
    ip,
    userAgent: request.headers.get("user-agent") ?? undefined,
    utm: parsed.data.utm,
  });
  return NextResponse.json(result, { status: result.status });
}
