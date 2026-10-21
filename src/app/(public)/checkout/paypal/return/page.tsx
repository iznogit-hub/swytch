import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { readerSession } from "@/auth";
import { Frame } from "@/components/storefront/shell";
import { confirmPaypalReturn } from "@/lib/shop/confirm";
import { formatMinor } from "@/lib/shop/money";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Payment", description: "A return from an earlier checkout desk. New orders use Razorpay." };

export default async function PaypalReturnPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const session = await readerSession();
  const params = await searchParams;
  const token = params.token || "";
  if (!session?.user?.email) redirect(`/sign-in?callbackUrl=${encodeURIComponent(`/checkout/paypal/return?token=${token}`)}`);
  const result = await confirmPaypalReturn(token, session.user.email);
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Earlier checkout</p>
        <h1>{result.state === "paid" ? "The order is paid." : result.state === "pending" ? "The order is still open." : "The order was not confirmed."}</h1>
      </header>
      <Frame>
        {result.state === "missing" ? <p>This return does not match an order on your account.</p> : null}
        {result.state !== "missing" ? (
          <>
            <p>
              {result.order.items.map((item) => item.title).join(", ")} · {formatMinor(result.order.amountMinor, "USD")}
            </p>
            <p>Status: {result.order.status === "paid" || result.state === "paid" ? "paid" : result.state}.</p>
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
