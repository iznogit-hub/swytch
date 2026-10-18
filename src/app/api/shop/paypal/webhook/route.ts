import { NextResponse } from "next/server";
import { nazarickDb } from "@/lib/nazarick/db";
import { markOrderPaid } from "@/lib/shop/orders";
import { fetchPaypalOrder, paypalWebhookVerified, readPaypalAmount } from "@/lib/shop/paypal";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!process.env.PAYPAL_WEBHOOK_ID) return NextResponse.json({ error: "PayPal webhook id is not set." }, { status: 503 });
  const raw = await request.text();
  const event = (await paypalWebhookVerified(request.headers, raw)) as {
    event_type?: string;
    resource?: { supplementary_data?: { related_ids?: { order_id?: string } }; custom_id?: string };
  } | null;
  if (!event) return NextResponse.json({ error: "Signature rejected." }, { status: 401 });
  if (event.event_type !== "PAYMENT.CAPTURE.COMPLETED") return NextResponse.json({ ok: true, ignored: true });

  const paypalOrderId = event.resource?.supplementary_data?.related_ids?.order_id || "";
  const db = nazarickDb();
  const local = paypalOrderId
    ? await db.shopOrder.findFirst({ where: { provider: "paypal", providerOrderId: paypalOrderId } })
    : event.resource?.custom_id
      ? await db.shopOrder.findUnique({ where: { id: event.resource.custom_id } })
      : null;
  if (!local?.providerOrderId) return NextResponse.json({ error: "Unknown order." }, { status: 404 });

  const remote = await fetchPaypalOrder(local.providerOrderId);
  const amount = remote ? readPaypalAmount(remote) : null;
  if (!remote || remote.status !== "COMPLETED" || !amount || amount.customId !== local.id) {
    return NextResponse.json({ error: "PayPal did not confirm the order." }, { status: 502 });
  }
  const result = await markOrderPaid({
    orderId: local.id,
    provider: "paypal",
    currency: amount.currency,
    amountMinor: amount.amountMinor,
    providerPaymentId: amount.captureId,
  });
  if (result === "mismatch") return NextResponse.json({ error: "Amount did not match." }, { status: 409 });
  return NextResponse.json({ ok: true, status: result });
}
