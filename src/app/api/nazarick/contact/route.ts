import { NextResponse } from "next/server";
import { nazarickDb } from "@/lib/nazarick/db";
import { featureEnabled } from "@/lib/nazarick/flags";
import { rateLimit } from "@/lib/nazarick/rate";
import { contactSchema } from "@/lib/nazarick/schemas";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_AGENCY_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`contact:${ip}`, 5, 60 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many messages." }, { status: 429 });
  }
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Check the form." }, { status: 400 });
  if (parsed.data.companyWebsite) return NextResponse.json({ ok: true });
  await nazarickDb().nzContact.create({
    data: { name: parsed.data.name, email: parsed.data.email, message: parsed.data.message },
  });
  return NextResponse.json({ ok: true });
}
