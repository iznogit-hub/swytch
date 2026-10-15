import { NextResponse } from "next/server";
import { nazarickDb } from "@/lib/nazarick/db";
import { featureEnabled } from "@/lib/nazarick/flags";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!featureEnabled("NAZARICK_TELEGRAM_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  const url = new URL(request.url);
  const target = url.searchParams.get("url");
  const bookSlug = url.searchParams.get("book") ?? "";
  if (!target || !target.startsWith("https://t.me/")) {
    return NextResponse.json({ error: "Telegram links only." }, { status: 400 });
  }
  const book = bookSlug ? await nazarickDb().nzBook.findUnique({ where: { slug: bookSlug } }) : null;
  await nazarickDb().nzEvent.create({
    data: { bookId: book?.id, type: "telegram_click", meta: { url: target } },
  });
  return NextResponse.redirect(target);
}
