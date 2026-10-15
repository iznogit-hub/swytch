import { NextResponse } from "next/server";
import { nazarickDb } from "@/lib/nazarick/db";
import { featureEnabled } from "@/lib/nazarick/flags";
import { verifyMailerLiteWebhook } from "@/lib/nazarick/mailerlite";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_MAILERLITE_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  const raw = await request.text();
  const signature = request.headers.get("signature") ?? request.headers.get("x-mailerlite-signature");
  if (!verifyMailerLiteWebhook(raw, signature)) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  }
  const body = JSON.parse(raw) as { event?: string; email?: string };
  const event = body.event ?? "";
  const email = (body.email ?? "").toLowerCase();
  if ((event === "subscriber.unsubscribed" || event === "subscriber.deleted") && email) {
    await nazarickDb().nzSubscriber.updateMany({
      where: { emailLower: email },
      data: { status: event === "subscriber.deleted" ? "erased" : "unsubscribed" },
    });
    await nazarickDb().nzEvent.create({ data: { type: "unsubscribed", meta: { event } } });
  }
  return NextResponse.json({ ok: true });
}
