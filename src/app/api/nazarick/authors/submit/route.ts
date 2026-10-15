import { NextResponse } from "next/server";
import { featureEnabled } from "@/lib/nazarick/flags";
import { provisionAuthor } from "@/lib/nazarick/provision";
import { rateLimit } from "@/lib/nazarick/rate";
import { onboardingSchema } from "@/lib/nazarick/schemas";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_ONBOARDING_ENABLED")) {
    return NextResponse.json({ error: "Onboarding is off." }, { status: 404 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`onboard:${ip}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many submissions." }, { status: 429 });
  }
  const body = await request.json().catch(() => null);
  const parsed = onboardingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Check the form.", issues: parsed.error.issues }, { status: 400 });
  }
  if (parsed.data.companyWebsite) {
    return NextResponse.json({ ok: true, accepted: false });
  }
  const result = await provisionAuthor(parsed.data, {
    ip,
    userAgent: request.headers.get("user-agent") ?? undefined,
  });
  return NextResponse.json({ ok: true, ...result });
}
