import { NextResponse } from "next/server";
import { nazarickDb } from "@/lib/nazarick/db";
import { featureEnabled } from "@/lib/nazarick/flags";
import { reviewSchema } from "@/lib/nazarick/schemas";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_ARC_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  const body = await request.json().catch(() => null);
  if (body && ("stars" in body || "rating" in body || "starRating" in body)) {
    return NextResponse.json({ error: "Star ratings are not collected." }, { status: 400 });
  }
  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Check the link." }, { status: 400 });
  const application = await nazarickDb().nzArcApplication.findUnique({
    where: { id: parsed.data.applicationId },
  });
  if (!application) return NextResponse.json({ error: "Unknown application." }, { status: 404 });
  await nazarickDb().nzArcReview.create({
    data: {
      applicationId: application.id,
      platform: parsed.data.platform,
      url: parsed.data.url,
      disclosurePresent: parsed.data.disclosurePresent,
      postedAt: new Date(),
    },
  });
  await nazarickDb().nzArcApplication.update({
    where: { id: application.id },
    data: { state: "reviewed" },
  });
  await nazarickDb().nzArcReminder.updateMany({
    where: { applicationId: application.id, sentAt: null },
    data: { skippedReason: "reviewed" },
  });
  return NextResponse.json({ ok: true, state: "reviewed" });
}
