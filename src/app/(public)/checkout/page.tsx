import type { Metadata } from "next";
import Link from "next/link";
import { readerSession } from "@/auth";
import { CheckoutForm } from "@/components/storefront/checkout-form";
import { Frame } from "@/components/storefront/shell";
import { authOpen, checkoutOpen } from "@/lib/shop/ready";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Checkout", description: "Pay for a seat, a module, or a book in dollars or rupees." };

export default async function CheckoutPage() {
  if (!checkoutOpen() || !authOpen()) {
    return (
      <section className="st-page ls-section">
        <header>
          <p className="ls-kicker">Checkout</p>
          <h1>Checkout coming soon.</h1>
          <p className="ls-lede">
            Razorpay will take dollars and rupees on this desk. It is not switched on yet. Nothing here can take a payment, and nothing is charged.
          </p>
        </header>
        <Frame>
          <div className="ls-actions">
            <Link className="ls-btn" href="/netherfiend/authors/apply">
              Book a strategy call
            </Link>
            <Link className="ls-btn ls-btn-ghost" href="/cart">
              Back to the cart
            </Link>
          </div>
        </Frame>
      </section>
    );
  }
  const session = await readerSession();
  const email = session?.user?.email || "reader@loyalties.space";
  return <CheckoutForm email={email} />;
}
