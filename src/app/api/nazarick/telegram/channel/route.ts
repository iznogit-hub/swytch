import { NextResponse } from "next/server";
import { adminAuthorized } from "@/lib/nazarick/admin-auth";
import { gateOutbound } from "@/lib/nazarick/approval-store";
import { nazarickDb } from "@/lib/nazarick/db";
import { featureEnabled } from "@/lib/nazarick/flags";
import { callTelegram } from "@/lib/nazarick/telegram";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_TELEGRAM_ENABLED") || !featureEnabled("NAZARICK_APPROVALS_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  if (!adminAuthorized(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const body = await request.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  const caption = typeof body?.caption === "string" ? body.caption.trim() : "";
  const documentUrl = typeof body?.documentUrl === "string" ? body.documentUrl.trim() : "";
  if (!text && !documentUrl) {
    return NextResponse.json({ error: "text or documentUrl is required." }, { status: 400 });
  }
  if (text.length > 4000 || caption.length > 1000) {
    return NextResponse.json({ error: "That text is too long." }, { status: 400 });
  }
  if (documentUrl && !documentUrl.startsWith("https://")) {
    return NextResponse.json({ error: "documentUrl must be an https URL." }, { status: 400 });
  }

  const channelId = process.env.NZ_TELEGRAM_CHANNEL_ID;
  if (!channelId) {
    return NextResponse.json({ error: "NZ_TELEGRAM_CHANNEL_ID is not set." }, { status: 503 });
  }

  const payload = { text, caption, documentUrl };
  const gate = await gateOutbound({
    kind: "telegram_channel",
    payload,
    requestedBy: "admin-token",
  });
  const db = nazarickDb();

  if (!gate.allow) {
    const existing = await db.nzOutbound.findFirst({
      where: { payloadHash: gate.payloadHash, kind: "telegram_channel", status: "held" },
    });
    if (!existing) {
      await db.nzOutbound.create({
        data: {
          kind: "telegram_channel",
          payload,
          payloadHash: gate.payloadHash,
          status: "held",
          approvalId: gate.approvalId,
        },
      });
    }
    return NextResponse.json(
      { ok: true, held: true, approvalId: gate.approvalId, payloadHash: gate.payloadHash },
      { status: 202 },
    );
  }

  const result = documentUrl
    ? await callTelegram("sendDocument", {
        chat_id: channelId,
        document: documentUrl,
        caption: caption || text || undefined,
      })
    : await callTelegram("sendMessage", { chat_id: channelId, text });

  await db.nzOutbound.create({
    data: {
      kind: "telegram_channel",
      payload: { ...payload, description: result.description ?? null },
      payloadHash: gate.payloadHash,
      status: result.ok ? "sent" : "failed",
      approvalId: gate.approvalId,
    },
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: "Telegram did not accept the channel post.", description: result.description ?? result.skipped },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true, held: false });
}
