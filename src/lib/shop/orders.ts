import { nazarickDb } from "@/lib/nazarick/db";
import type { ShopCurrency } from "@/lib/shop/money";

export async function markOrderPaid(input: {
  orderId: string;
  provider: "cashfree" | "paypal" | "razorpay";
  currency: ShopCurrency;
  amountMinor: number;
  providerPaymentId?: string | null;
}): Promise<"paid" | "already" | "missing" | "mismatch"> {
  const db = nazarickDb();
  const order = await db.shopOrder.findUnique({ where: { id: input.orderId } });
  if (!order) return "missing";
  if (order.status === "paid") return "already";
  const matches =
    order.status === "pending" &&
    order.provider === input.provider &&
    order.currency === input.currency &&
    order.amountMinor === input.amountMinor &&
    input.amountMinor > 0;
  if (!matches) {
    if (order.status === "pending") {
      await db.shopOrder.update({ where: { id: order.id }, data: { status: "failed" } });
    }
    return "mismatch";
  }
  const updated = await db.shopOrder.updateMany({
    where: { id: order.id, status: "pending" },
    data: {
      status: "paid",
      paidAt: new Date(),
      providerPaymentId: input.providerPaymentId || null,
    },
  });
  return updated.count === 1 ? "paid" : "already";
}
