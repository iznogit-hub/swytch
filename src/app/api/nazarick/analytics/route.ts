import { NextResponse } from "next/server";
import { z } from "zod";
import { nazarickDb } from "@/lib/nazarick/db";
import { rateLimit } from "@/lib/nazarick/rate";

export const dynamic = "force-dynamic";

const hitSchema = z.object({
  path: z.string().trim().min(1).max(180),
  utm_source: z.string().trim().max(80).optional().or(z.literal("")),
  utm_medium: z.string().trim().max(80).optional().or(z.literal("")),
  utm_campaign: z.string().trim().max(80).optional().or(z.literal("")),
  utm_content: z.string().trim().max(80).optional().or(z.literal("")),
  utm_term: z.string().trim().max(80).optional().or(z.literal("")),
});

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`analytics:${ip}`, 40, 60 * 1000)) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }
  const parsed = hitSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success || !parsed.data.path.startsWith("/netherfiend")) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const blank = (value?: string) => (value ? value : null);
  try {
    await nazarickDb().nzAnalyticsHit.create({
      data: {
        path: parsed.data.path,
        utmSource: blank(parsed.data.utm_source),
        utmMedium: blank(parsed.data.utm_medium),
        utmCampaign: blank(parsed.data.utm_campaign),
        utmContent: blank(parsed.data.utm_content),
        utmTerm: blank(parsed.data.utm_term),
      },
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 202 });
  }
  return NextResponse.json({ ok: true });
}
