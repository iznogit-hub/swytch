import { NextResponse } from "next/server";
import { secretsMatch } from "@/lib/nazarick/crypto";
import { nazarickDb } from "@/lib/nazarick/db";
import { featureEnabled } from "@/lib/nazarick/flags";
import { applySubscriberChange, recordTelegramLink } from "@/lib/nazarick/telegram-store";
import {
  callTelegram,
  parseCommand,
  planTelegramUpdate,
  readerBookSlug,
  replyMarkup,
  type TelegramUpdate,
} from "@/lib/nazarick/telegram";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_TELEGRAM_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  const expected = process.env.NZ_TELEGRAM_WEBHOOK_SECRET;
  const presented = request.headers.get("x-telegram-bot-api-secret-token") ?? "";
  if (!expected || !presented || !secretsMatch(presented, expected)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const update = (await request.json().catch(() => null)) as TelegramUpdate | null;
  if (!update) return NextResponse.json({ ok: true });

  const text = update.message?.text ?? "";
  const parsed = parseCommand(text);
  const start = parsed.command === "start" ? parsed.arg : "";
  const bookSlug = readerBookSlug(start);
  const book = bookSlug
    ? await nazarickDb().nzBook.findUnique({ where: { slug: bookSlug }, include: { author: true } })
    : null;

  const plan = planTelegramUpdate({
    update,
    book: book ? { title: book.title, penName: book.author.penName, slug: book.slug } : null,
  });

  for (const change of plan.changes) {
    await applySubscriberChange(change);
  }
  const chatId = update.message?.chat?.id;
  if (start && chatId != null) {
    await recordTelegramLink({ chatId: String(chatId), startParam: start, bookId: book?.id });
  }

  const token = process.env.NZ_TELEGRAM_BOT_TOKEN;
  if (!token) return NextResponse.json({ ok: true, replies: plan.replies });

  for (const ack of plan.acks) {
    await callTelegram("answerCallbackQuery", { callback_query_id: ack.callbackQueryId });
  }
  for (const reply of plan.replies) {
    await callTelegram("sendMessage", {
      chat_id: reply.chatId,
      text: reply.text,
      reply_markup: replyMarkup(reply.buttons),
    });
  }
  return NextResponse.json({ ok: true });
}
