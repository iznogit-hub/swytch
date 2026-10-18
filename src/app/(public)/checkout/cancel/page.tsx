import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";

export const metadata: Metadata = { title: "Checkout cancelled", description: "The payment was cancelled. The order stays unpaid." };

export default function CheckoutCancelPage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Checkout</p>
        <h1>Payment was cancelled.</h1>
      </header>
      <Frame>
        <p>Nothing was marked paid. The cart is still on this device if you want to try again.</p>
        <div className="ls-actions">
          <Link className="ls-btn" href="/checkout">
            Return to checkout
          </Link>
          <Link className="ls-btn ls-btn-ghost" href="/cart">
            Open the cart
          </Link>
        </div>
      </Frame>
    </section>
  );
}
