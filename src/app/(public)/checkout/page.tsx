import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { readerSession } from "@/auth";
import { CheckoutForm } from "@/components/storefront/checkout-form";
import { Frame } from "@/components/storefront/shell";
import { authOpen, cashfreeOpen, checkoutOpen, paypalOpen } from "@/lib/shop/ready";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Checkout", description: "Pay for a seat, a module, or a book." };

export default async function CheckoutPage() {
  if (!checkoutOpen() || !authOpen()) {
    return (
      <section className="ls-wrap ls-section">
        <header>
          <p className="ls-kicker">Checkout</p>
          <h1>Checkout coming soon.</h1>
          <p className="ls-lede">
            PayPal for US dollars and Cashfree for rupees are not switched on yet. Nothing on this desk can take a payment, and nothing is charged.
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
  if (!session?.user?.email) redirect("/sign-in?callbackUrl=/checkout");
  return <CheckoutForm email={session.user.email} paypal={paypalOpen()} cashfree={cashfreeOpen()} />;
}
