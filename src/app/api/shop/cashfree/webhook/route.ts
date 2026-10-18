import { NextResponse } from "next/server";
import { cashfreeSignatureValid, cashfreeTimestampFresh, fetchCashfreeOrder } from "@/lib/shop/cashfree";
import { markOrderPaid } from "@/lib/shop/orders";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const secret = process.env.CASHFREE_SECRET_KEY;
  if (!secret) return NextResponse.json({ error: "Cashfree is not configured." }, { status: 503 });

  const raw = await request.text();
  const timestamp = request.headers.get("x-webhook-timestamp") || "";
  const signature = request.headers.get("x-webhook-signature") || "";
  if (!cashfreeTimestampFresh(timestamp) || !cashfreeSignatureValid(raw, timestamp, signature, secret)) {
    return NextResponse.json({ error: "Signature rejected." }, { status: 401 });
  }

  let orderId = "";
  try {
    const payload = JSON.parse(raw) as { data?: { order?: { order_id?: string } } };
    orderId = payload.data?.order?.order_id || "";
  } catch {
    return NextResponse.json({ error: "Unreadable body." }, { status: 400 });
  }
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(orderId)) return NextResponse.json({ error: "Unknown order." }, { status: 400 });

  const remote = await fetchCashfreeOrder(orderId);
  if (!remote) return NextResponse.json({ error: "Cashfree did not confirm the order." }, { status: 502 });
  if (remote.status !== "PAID") return NextResponse.json({ ok: true, status: remote.status });

  const result = await markOrderPaid({ orderId, provider: "cashfree", currency: remote.currency, amountMinor: remote.amountMinor });
  if (result === "mismatch") return NextResponse.json({ error: "Amount did not match." }, { status: 409 });
  return NextResponse.json({ ok: true, status: result });
}
