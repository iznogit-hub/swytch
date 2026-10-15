import { NextResponse } from "next/server";
import { handOffToBots } from "@/lib/nazarick/handoff";
import { featureEnabled } from "@/lib/nazarick/flags";
import { rateLimit } from "@/lib/nazarick/rate";
import { onboardingSchema } from "@/lib/nazarick/schemas";

export const dynamic = "force-dynamic";

function clientKey(request: Request): string {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  return `handoff:${ip}`;
}

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_ONBOARDING_ENABLED")) {
    return NextResponse.json({ error: "Onboarding is closed." }, { status: 404 });
  }
  if (!rateLimit(clientKey(request), 8, 60 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many orders from this network. Wait and try again." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const parsed = onboardingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Check the form." }, { status: 400 });
  }

  try {
    const result = await handOffToBots(parsed.data);
    const status = result.status === "rejected" ? 502 : 202;
    return NextResponse.json(result, { status });
  } catch {
    return NextResponse.json(
      { error: "The guardian hall could not be reached. Nothing else ran in this app." },
      { status: 502 },
    );
  }
}
