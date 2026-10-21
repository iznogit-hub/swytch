import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { readerSession } from "@/auth";
import { Frame } from "@/components/storefront/shell";
import { readOrderReturn } from "@/lib/shop/confirm";
import { formatMinor } from "@/lib/shop/money";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Payment", description: "The result of a Razorpay return." };

export default async function CheckoutReturnPage({ searchParams }: { searchParams: Promise<{ order_id?: string }> }) {
  const session = await readerSession();
  const params = await searchParams;
  const orderId = params.order_id || "";
  if (!session?.user?.email) redirect(`/sign-in?callbackUrl=${encodeURIComponent(`/checkout/return?order_id=${orderId}`)}`);
  const result = await readOrderReturn(orderId, session.user.email);
  const paid = result.state === "paid";
  const pending = result.state === "pending";
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Razorpay</p>
        <h1>
          {paid
            ? "The order is paid."
            : pending
              ? "The order is still open."
              : result.state === "unavailable"
                ? "The ledger could not be read."
                : "The order was not confirmed."}
        </h1>
      </header>
      <Frame>
        {result.state === "unavailable" ? <p>The order book is not connected. Nothing on this page was invented.</p> : null}
        {result.state === "missing" ? <p>This return does not match an order on your account.</p> : null}
        {result.state === "paid" || result.state === "pending" || result.state === "failed" ? (
          <>
            <p>
              {result.order.items.map((item) => item.title).join(", ")} · {formatMinor(result.order.amountMinor, result.order.currency === "USD" ? "USD" : "INR")}
            </p>
            <p>Status: {result.order.status}.</p>
          </>
        ) : null}
        <div className="ls-actions">
          <Link className="ls-btn" href="/account">
            Order history
          </Link>
        </div>
      </Frame>
    </section>
  );
}
