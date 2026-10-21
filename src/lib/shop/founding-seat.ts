import { handOffToBots } from "@/lib/nazarick/handoff";
import { databaseConfigured } from "@/lib/db-ready";
import { nazarickDb } from "@/lib/nazarick/db";

const SEAT_SLUGS = new Set(["seat-initiate", "seat-ascendant", "seat-sovereign"]);

/** After a paid order, record a founding seat and tell the guardian hall. Failures do not unpay the order. */
export async function afterPaidOrder(orderId: string): Promise<void> {
  if (!databaseConfigured()) return;
  try {
    const db = nazarickDb();
    const order = await db.shopOrder.findUnique({ where: { id: orderId }, include: { items: true } });
    if (!order || order.status !== "paid") return;
    const seat = order.items.find((item) => SEAT_SLUGS.has(item.bookSlug));
    if (seat) {
      const tier = seat.bookSlug.replace(/^seat-/, "");
      const email = order.email.toLowerCase();
      await db.foundingSeat.upsert({
        where: { email },
        create: { email, tier, status: "paid", source: order.provider },
        update: { tier, status: "paid", source: order.provider },
      });
      await db.authorSubscription.create({
        data: {
          email,
          tier,
          status: "paid",
          provider: order.provider,
          currency: order.currency,
          amountMinor: order.amountMinor,
          providerRef: order.providerPaymentId,
          websiteIncluded: true,
          domainIncluded: true,
          readerId: order.readerId,
        },
      });
    }
    await handOffToBots({
      orderId: order.id,
      email: order.email,
      currency: order.currency,
      amountMinor: order.amountMinor,
      provider: order.provider,
      items: order.items.map((item) => ({ slug: item.bookSlug, title: item.title, quantity: item.quantity })),
    });
  } catch (error) {
    console.warn("[paid order]", error instanceof Error ? error.message : "follow-up failed");
  }
}
