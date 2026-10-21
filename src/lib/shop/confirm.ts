import { nazarickDb } from "@/lib/nazarick/db";
import { fetchCashfreeOrder } from "@/lib/shop/cashfree";
import { markOrderPaid } from "@/lib/shop/orders";
import { capturePaypalOrder, readPaypalAmount } from "@/lib/shop/paypal";

/** Shows a return for any provider. Does not call Cashfree or PayPal, and does not mark an order paid. */
export async function readOrderReturn(orderId: string, email: string) {
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(orderId)) return { state: "missing" as const };
  try {
    const db = nazarickDb();
    const order = await db.shopOrder.findUnique({ where: { id: orderId }, include: { items: true } });
    if (!order || order.email !== email) return { state: "missing" as const };
    if (order.status === "paid") return { state: "paid" as const, order };
    if (order.status === "failed" || order.status === "cancelled") return { state: "failed" as const, order };
    return { state: "pending" as const, order };
  } catch {
    return { state: "unavailable" as const };
  }
}

export async function confirmCashfreeReturn(orderId: string, email: string) {
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(orderId)) return { state: "missing" as const };
  const db = nazarickDb();
  const order = await db.shopOrder.findUnique({ where: { id: orderId }, include: { items: true } });
  if (!order || order.email !== email || order.provider !== "cashfree") return { state: "missing" as const };
  if (order.status === "paid") return { state: "paid" as const, order };
  const remote = await fetchCashfreeOrder(order.id);
  if (!remote) return { state: "pending" as const, order };
  if (remote.status !== "PAID") return { state: remote.status === "ACTIVE" ? ("pending" as const) : ("failed" as const), order };
  const result = await markOrderPaid({ orderId: order.id, provider: "cashfree", currency: "INR", amountMinor: remote.amountMinor });
  if (result === "paid" || result === "already") {
    const fresh = await db.shopOrder.findUnique({ where: { id: order.id }, include: { items: true } });
    return { state: "paid" as const, order: fresh ?? order };
  }
  return { state: "failed" as const, order };
}

export async function confirmPaypalReturn(paypalOrderId: string, email: string) {
  if (!/^[A-Z0-9]+$/i.test(paypalOrderId)) return { state: "missing" as const };
  const db = nazarickDb();
  const order = await db.shopOrder.findFirst({ where: { provider: "paypal", providerOrderId: paypalOrderId }, include: { items: true } });
  if (!order || order.email !== email) return { state: "missing" as const };
  if (order.status === "paid") return { state: "paid" as const, order };
  const captured = await capturePaypalOrder(paypalOrderId);
  const amount = captured ? readPaypalAmount(captured) : null;
  if (!captured || captured.status !== "COMPLETED" || !amount || amount.customId !== order.id) {
    return { state: "pending" as const, order };
  }
  const result = await markOrderPaid({
    orderId: order.id,
    provider: "paypal",
    currency: "USD",
    amountMinor: amount.amountMinor,
    providerPaymentId: amount.captureId,
  });
  if (result === "paid" || result === "already") {
    const fresh = await db.shopOrder.findUnique({ where: { id: order.id }, include: { items: true } });
    return { state: "paid" as const, order: fresh ?? order };
  }
  return { state: "failed" as const, order };
}
