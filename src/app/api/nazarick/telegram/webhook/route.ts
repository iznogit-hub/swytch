import { NextResponse } from "next/server";
import { secretsMatch } from "@/lib/nazarick/crypto";
import { nazarickDb } from "@/lib/nazarick/db";
import { featureEnabled } from "@/lib/nazarick/flags";
import { handleTelegramText } from "@/lib/nazarick/telegram";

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
  const update = (await request.json().catch(() => null)) as {
    message?: { chat?: { id?: number }; text?: string };
  } | null;
  const chatId = update?.message?.chat?.id;
  const text = update?.message?.text ?? "";
  if (!chatId || !text) return NextResponse.json({ ok: true });

  const start = text.startsWith("/start ") ? text.slice(7).trim() : "";
  const slug = start.split("_")[0];
  const book = slug ? await nazarickDb().nzBook.findUnique({ where: { slug }, include: { author: true } }) : null;
  if (start) {
    await nazarickDb().nzTelegramLink.create({
      data: { telegramUserId: String(chatId), bookId: book?.id, startParam: start },
    });
  }
  const reply = handleTelegramText({
    chatId,
    text,
    startParam: start,
    penName: book?.author.penName,
    bookTitle: book?.title,
    bookSlug: book?.slug,
  });

  const token = process.env.NZ_TELEGRAM_BOT_TOKEN;
  if (token) {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: reply.chatId,
        text: reply.text,
        reply_markup: reply.buttons
          ? { inline_keyboard: reply.buttons.map((row) => row.map((button) => ({ text: button.text, url: button.url }))) }
          : undefined,
      }),
    });
  }
  return NextResponse.json({ ok: true, reply: token ? undefined : reply });
}
