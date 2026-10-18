import { NextResponse } from "next/server";
import { confirmSubscribe } from "@/lib/nazarick/delivery";
import { featureEnabled } from "@/lib/nazarick/flags";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!featureEnabled("NAZARICK_CHAPTERS_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  const token = new URL(request.url).searchParams.get("token") ?? "";
  const result = await confirmSubscribe(token, {
    ip: request.headers.get("x-forwarded-for")?.split(",")[0]?.trim(),
    userAgent: request.headers.get("user-agent") ?? undefined,
  });
  if (!result.ok) return NextResponse.json(result, { status: 400 });
  return NextResponse.redirect(new URL(`/netherfiend/read/download/${result.grantId}`, request.url));
}
