import { NextResponse } from "next/server";
import { afterPaidOrder } from "@/lib/shop/founding-seat";
import { markOrderPaid } from "@/lib/shop/orders";
import { fetchRazorpayPayment, razorpayWebhookValid } from "@/lib/shop/razorpay";
import type { ShopCurrency } from "@/lib/shop/money";
import { nazarickDb } from "@/lib/nazarick/db";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Razorpay webhook secret is not set." }, { status: 503 });
  const raw = await request.text();
  if (!razorpayWebhookValid(raw, request.headers.get("x-razorpay-signature"), secret)) {
    return NextResponse.json({ error: "Signature rejected." }, { status: 401 });
  }
  const event = JSON.parse(raw) as {
    event?: string;
    payload?: { payment?: { entity?: { id?: string; order_id?: string; amount?: number; currency?: string; status?: string; notes?: { shopOrderId?: string } } } };
  };
  if (event.event !== "payment.captured" && event.event !== "order.paid") {
    return NextResponse.json({ ok: true, ignored: true });
  }
  const entity = event.payload?.payment?.entity;
  if (!entity?.id || !entity.order_id) return NextResponse.json({ error: "Payment missing." }, { status: 400 });
  const remote = await fetchRazorpayPayment(entity.id);
  if (!remote || (remote.status !== "captured" && remote.status !== "authorized")) {
    return NextResponse.json({ error: "Razorpay did not confirm the payment." }, { status: 502 });
  }
  const shopOrderId = remote.notes?.shopOrderId || entity.notes?.shopOrderId || "";
  const db = nazarickDb();
  const local = shopOrderId
    ? await db.shopOrder.findUnique({ where: { id: shopOrderId } })
    : await db.shopOrder.findFirst({ where: { provider: "razorpay", providerOrderId: remote.order_id || entity.order_id } });
  if (!local) return NextResponse.json({ error: "Unknown order." }, { status: 404 });
  const currency = (remote.currency === "INR" || remote.currency === "USD" ? remote.currency : null) as ShopCurrency | null;
  if (!currency || remote.amount !== local.amountMinor || remote.order_id !== local.providerOrderId) {
    return NextResponse.json({ error: "Amount did not match." }, { status: 409 });
  }
  const result = await markOrderPaid({
    orderId: local.id,
    provider: "razorpay",
    currency,
    amountMinor: remote.amount,
    providerPaymentId: remote.id,
  });
  if (result === "mismatch") return NextResponse.json({ error: "Amount did not match." }, { status: 409 });
  if (result === "paid") await afterPaidOrder(local.id);
  return NextResponse.json({ ok: true, status: result });
}
