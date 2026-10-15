import { NextResponse } from "next/server";
import { adminAuthorized } from "@/lib/nazarick/admin-auth";
import { gateOutbound } from "@/lib/nazarick/approval-store";
import { nazarickDb } from "@/lib/nazarick/db";
import { featureEnabled } from "@/lib/nazarick/flags";
import {
  activeSubscriberFilter,
  BROADCAST_BATCH,
  callTelegram,
  sendBroadcastMessages,
  withStopFooter,
} from "@/lib/nazarick/telegram";

export const dynamic = "force-dynamic";

const MAX_TEXT = 4000;

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_TELEGRAM_ENABLED") || !featureEnabled("NAZARICK_APPROVALS_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  if (!adminAuthorized(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const body = await request.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  const cursor = typeof body?.cursor === "string" ? body.cursor.trim() : "";
  const dryRun = body?.dryRun === true;
  if (!text || text.length > MAX_TEXT) {
    return NextResponse.json({ error: "text is required and must be under 4000 characters." }, { status: 400 });
  }

  const db = nazarickDb();
  if (dryRun) {
    const recipients = await db.nzTelegramSubscriber.count({ where: activeSubscriberFilter() });
    return NextResponse.json({ ok: true, dryRun: true, recipients });
  }

  const payload = { text: withStopFooter(text) };
  const gate = await gateOutbound({
    kind: "telegram_broadcast",
    payload,
    requestedBy: "admin-token",
  });

  if (!gate.allow) {
    const existing = await db.nzOutbound.findFirst({
      where: { payloadHash: gate.payloadHash, kind: "telegram_broadcast", status: "held" },
    });
    if (!existing) {
      await db.nzOutbound.create({
        data: {
          kind: "telegram_broadcast",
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

  const rows = await db.nzTelegramSubscriber.findMany({
    where: activeSubscriberFilter(cursor || undefined),
    orderBy: { chatId: "asc" },
    take: BROADCAST_BATCH,
    select: { chatId: true },
  });
  const result = await sendBroadcastMessages({
    chatIds: rows.map((row) => row.chatId),
    text,
    send: async (chatId, message) => {
      const response = await callTelegram("sendMessage", { chat_id: chatId, text: message });
      return { ok: response.ok, retryAfter: response.retryAfter };
    },
  });
  const nextCursor = rows.length === BROADCAST_BATCH ? rows[rows.length - 1]?.chatId ?? null : null;

  await db.nzOutbound.create({
    data: {
      kind: "telegram_broadcast",
      payload: { ...payload, sent: result.sent.length, failed: result.failed.length },
      payloadHash: gate.payloadHash,
      status: "sent",
      approvalId: gate.approvalId,
    },
  });

  return NextResponse.json({
    ok: true,
    held: false,
    sent: result.sent.length,
    failed: result.failed.length,
    nextCursor,
  });
}
