import { NextResponse } from "next/server";
import { readerSession } from "@/auth";
import { nazarickDb } from "@/lib/nazarick/db";
import { cashfreeMode, createCashfreeOrder } from "@/lib/shop/cashfree";
import { normalizePhone, publicOrigin, sameOrigin, validPhone } from "@/lib/shop/origin";
import { createPaypalOrder, paypalMode } from "@/lib/shop/paypal";
import { quoteCart } from "@/lib/shop/quote";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Open checkout from the house." }, { status: 403 });
  const session = await readerSession();
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: "Sign in before checkout." }, { status: 401 });

  const body = (await request.json().catch(() => null)) as { region?: unknown; phone?: unknown; items?: unknown } | null;
  const region = body?.region === "IN" ? "IN" : body?.region === "INTL" ? "INTL" : null;
  if (!region) return NextResponse.json({ error: "Choose India or international." }, { status: 400 });

  const currency = region === "IN" ? "INR" : "USD";
  const quote = quoteCart(body?.items, currency);
  if (!quote.ok) return NextResponse.json({ error: quote.error }, { status: 400 });

  const phone = typeof body?.phone === "string" ? normalizePhone(body.phone) : "";
  if (region === "IN" && !validPhone(phone)) {
    return NextResponse.json({ error: "A phone number is required for a rupee payment." }, { status: 400 });
  }

  const db = nazarickDb();
  const reader = await db.shopReader.findUnique({ where: { email } });
  const order = await db.shopOrder.create({
    data: {
      readerId: reader?.id,
      email,
      status: "pending",
      provider: region === "IN" ? "cashfree" : "paypal",
      currency,
      amountMinor: quote.amountMinor,
      phone: region === "IN" ? phone : null,
      items: { create: quote.items.map((item) => ({ bookSlug: item.slug, title: item.title, quantity: item.quantity, unitMinor: item.unitMinor })) },
    },
  });

  const origin = publicOrigin(request);
  if (region === "IN") {
    await db.shopOrder.update({ where: { id: order.id }, data: { providerOrderId: order.id } });
    const created = await createCashfreeOrder({
      orderId: order.id,
      amountMinor: quote.amountMinor,
      email,
      name: session.user?.name || "Reader",
      phone,
      customerId: reader?.id || order.id,
      returnUrl: `${origin}/checkout/return?order_id={order_id}`,
    });
    if ("error" in created) {
      await db.shopOrder.update({ where: { id: order.id }, data: { status: "failed" } });
      return NextResponse.json({ error: created.error }, { status: 503 });
    }
    return NextResponse.json({ orderId: order.id, provider: "cashfree", paymentSessionId: created.paymentSessionId, mode: cashfreeMode() });
  }

  const created = await createPaypalOrder({
    shopOrderId: order.id,
    amountMinor: quote.amountMinor,
    description: quote.items.map((item) => item.title).join(", "),
    returnUrl: `${origin}/checkout/paypal/return`,
    cancelUrl: `${origin}/checkout/cancel`,
  });
  if ("error" in created) {
    await db.shopOrder.update({ where: { id: order.id }, data: { status: "failed" } });
    return NextResponse.json({ error: created.error }, { status: 503 });
  }
  await db.shopOrder.update({ where: { id: order.id }, data: { providerOrderId: created.id } });
  return NextResponse.json({ orderId: order.id, provider: "paypal", approveUrl: created.approveUrl, mode: paypalMode() });
}
