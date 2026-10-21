import { NextResponse } from "next/server";
import { readerSession } from "@/auth";
import { nazarickDb } from "@/lib/nazarick/db";
import { afterPaidOrder } from "@/lib/shop/founding-seat";
import type { ShopCurrency } from "@/lib/shop/money";
import { markOrderPaid } from "@/lib/shop/orders";
import { checkoutSignatureValid, fetchRazorpayPayment } from "@/lib/shop/razorpay";
import { sameOrigin } from "@/lib/shop/origin";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Open checkout from the house." }, { status: 403 });
  const session = await readerSession();
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: "Sign in before checkout." }, { status: 401 });
  const body = (await request.json().catch(() => null)) as {
    orderId?: string;
    razorpayOrderId?: string;
    razorpayPaymentId?: string;
    razorpaySignature?: string;
  } | null;
  if (!body?.orderId || !body.razorpayOrderId || !body.razorpayPaymentId || !body.razorpaySignature) {
    return NextResponse.json({ error: "Payment note incomplete." }, { status: 400 });
  }
  if (!checkoutSignatureValid(body.razorpayOrderId, body.razorpayPaymentId, body.razorpaySignature)) {
    return NextResponse.json({ error: "Signature rejected." }, { status: 401 });
  }
  const remote = await fetchRazorpayPayment(body.razorpayPaymentId);
  if (!remote || (remote.status !== "captured" && remote.status !== "authorized")) {
    return NextResponse.json({ error: "Razorpay did not confirm the payment." }, { status: 502 });
  }
  const db = nazarickDb();
  const local = await db.shopOrder.findUnique({ where: { id: body.orderId } });
  if (!local || local.email !== email || local.provider !== "razorpay" || local.providerOrderId !== body.razorpayOrderId) {
    return NextResponse.json({ error: "Unknown order." }, { status: 404 });
  }
  const currency = (remote.currency === "INR" || remote.currency === "USD" ? remote.currency : null) as ShopCurrency | null;
  if (!currency || remote.amount !== local.amountMinor) {
    return NextResponse.json({ error: "Amount did not match." }, { status: 409 });
  }
  const result = await markOrderPaid({
    orderId: local.id,
    provider: "razorpay",
    currency,
    amountMinor: remote.amount,
    providerPaymentId: remote.id ?? null,
  });
  if (result === "paid") await afterPaidOrder(local.id);
  if (result === "mismatch") return NextResponse.json({ error: "Amount did not match." }, { status: 409 });
  return NextResponse.json({ ok: true, status: result });
}
