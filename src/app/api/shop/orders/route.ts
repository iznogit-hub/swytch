import { NextResponse } from "next/server";
import { readerSession } from "@/auth";
import { databaseConfigured } from "@/lib/db-ready";
import { nazarickDb } from "@/lib/nazarick/db";
import { createRazorpayOrder, razorpayConfigured } from "@/lib/shop/razorpay";
import { sameOrigin } from "@/lib/shop/origin";
import { quoteCart } from "@/lib/shop/quote";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Open checkout from the house." }, { status: 403 });
  if (!razorpayConfigured()) return NextResponse.json({ error: "Checkout coming soon." }, { status: 503 });
  if (!databaseConfigured()) return NextResponse.json({ error: "The ledger is not connected. Nothing was charged." }, { status: 503 });

  const session = await readerSession();
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: "Sign in before checkout." }, { status: 401 });

  const body = (await request.json().catch(() => null)) as { region?: unknown; items?: unknown } | null;
  const region = body?.region === "IN" ? "IN" : body?.region === "INTL" ? "INTL" : null;
  if (!region) return NextResponse.json({ error: "Choose dollars or rupees." }, { status: 400 });

  const currency = region === "IN" ? "INR" : "USD";
  const quote = quoteCart(body?.items, currency);
  if (!quote.ok) return NextResponse.json({ error: quote.error }, { status: 400 });

  const db = nazarickDb();
  const reader = await db.shopReader.findUnique({ where: { email } });
  const order = await db.shopOrder.create({
    data: {
      readerId: reader?.id,
      email,
      status: "pending",
      provider: "razorpay",
      currency,
      amountMinor: quote.amountMinor,
      items: { create: quote.items.map((item) => ({ bookSlug: item.slug, title: item.title, quantity: item.quantity, unitMinor: item.unitMinor })) },
    },
  });

  const created = await createRazorpayOrder({ shopOrderId: order.id, amountMinor: quote.amountMinor, currency });
  if ("error" in created) {
    await db.shopOrder.update({ where: { id: order.id }, data: { status: "failed" } });
    return NextResponse.json({ error: created.error }, { status: 503 });
  }
  await db.shopOrder.update({ where: { id: order.id }, data: { providerOrderId: created.id } });
  return NextResponse.json({
    orderId: order.id,
    provider: "razorpay",
    keyId: process.env.RAZORPAY_KEY_ID,
    razorpayOrderId: created.id,
    amount: created.amount,
    currency: created.currency,
  });
}
