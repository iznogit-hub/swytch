import { NextResponse } from "next/server";
import { scoreArcApplication } from "@/lib/nazarick/arc";
import { hashEmail } from "@/lib/nazarick/crypto";
import { nazarickDb } from "@/lib/nazarick/db";
import { featureEnabled } from "@/lib/nazarick/flags";
import { rateLimit } from "@/lib/nazarick/rate";
import { arcApplySchema } from "@/lib/nazarick/schemas";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_ARC_ENABLED")) {
    return NextResponse.json({ error: "ARC is off." }, { status: 404 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`arc:${ip}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many applications." }, { status: 429 });
  }
  const body = await request.json().catch(() => null);
  const parsed = arcApplySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Check the form." }, { status: 400 });
  if (parsed.data.companyWebsite) return NextResponse.json({ ok: true });
  if (Date.now() - parsed.data.formStartedAt < 3000) {
    return NextResponse.json({ error: "Form submitted too quickly." }, { status: 400 });
  }
  const book = await nazarickDb().nzBook.findUnique({
    where: { slug: parsed.data.bookSlug },
    include: { campaigns: true },
  });
  const campaign = book?.campaigns[0];
  if (!book || !campaign) return NextResponse.json({ error: "No ARC campaign for this book." }, { status: 404 });
  const scored = scoreArcApplication({
    platforms: parsed.data.platforms,
    profileUrls: parsed.data.profileUrls,
    email: parsed.data.email,
  });
  const application = await nazarickDb().nzArcApplication.create({
    data: {
      campaignId: campaign.id,
      emailLower: parsed.data.email.toLowerCase(),
      name: parsed.data.name,
      country: parsed.data.country,
      format: parsed.data.format,
      platforms: parsed.data.platforms,
      profileUrls: parsed.data.profileUrls,
      reviewLinks: parsed.data.reviewLinks,
      genres: parsed.data.genres,
      warningsAck: true,
      canReviewIn21: parsed.data.canReviewIn21,
      age18: true,
      policyAck: true,
      marketingOptIn: parsed.data.marketingOptIn,
      score: scored.score,
      flags: scored.flags,
      state: "queued",
    },
  });
  await nazarickDb().nzEvent.create({
    data: {
      bookId: book.id,
      type: "arc_applied",
      meta: { applicationId: application.id, emailHash: hashEmail(parsed.data.email) },
    },
  });
  return NextResponse.json({
    ok: true,
    applicationId: application.id,
    state: "queued",
    message: "You're in the queue. A person or an approval rule decides delivery. A review is never required.",
  });
}
