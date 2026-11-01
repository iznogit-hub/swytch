import type { Metadata } from "next";
import Link from "next/link";
import { readerSession } from "@/auth";
import { CheckoutForm } from "@/components/storefront/checkout-form";
import { Frame } from "@/components/storefront/shell";
import { checkoutOpen } from "@/lib/shop/ready";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Checkout", description: "Pay for a seat, a module, or a book in US dollars." };

export default async function CheckoutPage() {
  if (!checkoutOpen()) {
    return (
      <section className="st-page ls-section">
        <header>
          <p className="ls-kicker">Checkout</p>
          <h1>Checkout coming soon.</h1>
          <p className="ls-lede">Razorpay will charge US dollars on this desk. It is not switched on yet. Nothing here can take a payment, and nothing is charged.</p>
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
  const email = session?.user?.email;
  if (!email) {
    return (
      <section className="st-page ls-section">
        <header>
          <p className="ls-kicker">Checkout</p>
          <h1>Sign in to pay.</h1>
          <p className="ls-lede">Checkout uses the house sign-in. The charge is in US dollars, and nothing is taken until Razorpay confirms it.</p>
        </header>
        <Frame>
          <Link className="ls-btn" href="/sign-in?callbackUrl=/checkout">
            Sign in
          </Link>
        </Frame>
      </section>
    );
  }
  return <CheckoutForm email={email} />;
}
