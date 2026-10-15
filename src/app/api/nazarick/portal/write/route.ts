import { NextResponse } from "next/server";
import { secretsMatch } from "@/lib/nazarick/crypto";
import { portalWriteSchema, writePortalSnapshot } from "@/lib/nazarick/portal-store";
import { rateLimit } from "@/lib/nazarick/rate";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`portal-write:${ip}`, 30, 60 * 1000)) {
    return NextResponse.json({ error: "Slow down." }, { status: 429 });
  }

  const expected = process.env.NAZARICK_PORTAL_WRITE_SECRET;
  const presented = request.headers.get("x-nazarick-portal-secret") || "";
  if (!expected || !presented || !secretsMatch(presented, expected)) {
    return NextResponse.json({ error: "Portal write secret rejected." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = portalWriteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid portal snapshot." }, { status: 400 });
  }

  const id = await writePortalSnapshot(parsed.data);
  return NextResponse.json({ ok: true, profileId: id });
}
