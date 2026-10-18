import { NextResponse } from "next/server";
import { nazarickDb } from "@/lib/nazarick/db";
import { featureEnabled } from "@/lib/nazarick/flags";
import { rateLimit } from "@/lib/nazarick/rate";
import { gateOutbound } from "@/lib/nazarick/approval-store";
import { hashEmail } from "@/lib/nazarick/crypto";
import { signDoiToken } from "@/lib/nazarick/signed-links";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_CHAPTERS_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const bookSlug = typeof body?.bookSlug === "string" ? body.bookSlug : "";
  if (!email || !bookSlug) return NextResponse.json({ ok: true });
  if (!rateLimit(`resend:${email}`, 3, 24 * 60 * 60 * 1000)) {
    return NextResponse.json({ ok: true });
  }
  const book = await nazarickDb().nzBook.findUnique({ where: { slug: bookSlug } });
  if (book) {
    const subscriber = await nazarickDb().nzSubscriber.findUnique({
      where: { bookId_emailLower: { bookId: book.id, emailLower: email } },
    });
    if (subscriber?.status === "confirmed") {
      const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24;
      const token = signDoiToken({ bookId: book.id, email, exp });
      const confirmUrl = absoluteUrl(`/netherfiend/read/confirm?token=${encodeURIComponent(token)}`);
      await gateOutbound({
        kind: "download_resend",
        targetId: subscriber.id,
        payload: { emailHash: hashEmail(email), confirmUrl, bookId: book.id },
        requestedBy: "resend",
      });
    }
  }
  return NextResponse.json({
    ok: true,
    message: "If that address is confirmed, a fresh link is on the way.",
  });
}
