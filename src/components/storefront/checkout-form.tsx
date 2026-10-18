"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useCart } from "@/components/storefront/cart";
import { Frame } from "@/components/storefront/shell";
import { formatMinor } from "@/lib/shop/money";
import { quoteCart } from "@/lib/shop/quote";

interface CashfreeCheckout {
  checkout: (options: { paymentSessionId: string; redirectTarget: "_self" }) => Promise<void>;
}

declare global {
  interface Window {
    Cashfree?: (options: { mode: "sandbox" | "production" }) => CashfreeCheckout;
  }
}

async function loadCashfree(): Promise<void> {
  if (window.Cashfree) return;
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://sdk.cashfree.com/js/v3/cashfree.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Cashfree did not load."));
    document.body.appendChild(script);
  });
}

export function CheckoutForm({ email, paypal, cashfree }: { email: string; paypal: boolean; cashfree: boolean }) {
  const cart = useCart();
  const [region, setRegion] = useState<"IN" | "INTL">(cashfree ? "IN" : "INTL");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const regionOpen = region === "IN" ? cashfree : paypal;
  const quote = quoteCart(cart.items, region === "IN" ? "INR" : "USD");

  async function pay(event: FormEvent) {
    event.preventDefault();
    if (!quote.ok) {
      setError(quote.error);
      return;
    }
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/shop/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ region, phone, items: cart.items }),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        provider?: string;
        paymentSessionId?: string;
        approveUrl?: string;
        mode?: "sandbox" | "production";
      };
      if (!response.ok) {
        setError(payload.error || "The desk could not open payment.");
        setPending(false);
        return;
      }
      if (payload.provider === "cashfree" && payload.paymentSessionId) {
        await loadCashfree();
        if (!window.Cashfree) throw new Error("Cashfree did not load.");
        const cashfree = window.Cashfree({ mode: payload.mode === "production" ? "production" : "sandbox" });
        await cashfree.checkout({ paymentSessionId: payload.paymentSessionId, redirectTarget: "_self" });
        return;
      }
      if (payload.provider === "paypal" && payload.approveUrl) {
        const url = new URL(payload.approveUrl);
        if (url.protocol !== "https:" || !url.hostname.endsWith("paypal.com")) throw new Error("PayPal link refused.");
        window.location.assign(url.toString());
        return;
      }
      setError("The desk returned an incomplete payment.");
    } catch {
      setError("Payment could not be opened. Nothing was marked paid.");
    }
    setPending(false);
  }

  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Checkout</p>
        <h1>Settle the account.</h1>
        <p className="ls-lede">Signed in as {email}. The amount is taken from the shelf, not from this page.</p>
      </header>
      {!cart.ready ? <p>Opening the cart.</p> : null}
      {cart.ready && cart.items.length === 0 ? (
        <Frame>
          <p>The cart is empty.</p>
          <Link className="ls-btn" href="/catalog">
            Browse the shelf
          </Link>
        </Frame>
      ) : null}
      {cart.ready && cart.items.length > 0 ? (
        <Frame>
          <form className="ls-form" onSubmit={pay}>
            <fieldset className="ls-choice">
              <legend>Where you are paying from</legend>
              <label>
                <input type="radio" name="region" value="IN" checked={region === "IN"} onChange={() => setRegion("IN")} />
                India, in rupees, through Cashfree{cashfree ? "" : " (coming soon)"}
              </label>
              <label>
                <input type="radio" name="region" value="INTL" checked={region === "INTL"} onChange={() => setRegion("INTL")} />
                United States and elsewhere, in dollars, through PayPal{paypal ? "" : " (coming soon)"}
              </label>
            </fieldset>
            {region === "IN" ? (
              <label>
                Phone
                <input value={phone} onChange={(event) => setPhone(event.target.value)} inputMode="tel" autoComplete="tel" required placeholder="+91…" />
              </label>
            ) : null}
            {!regionOpen ? <p className="ls-note">Checkout coming soon for this desk.</p> : null}
            {quote.ok ? <p>Due {formatMinor(quote.amountMinor, quote.currency)}.</p> : <p>{quote.error}</p>}
            {error ? (
              <p className="ls-alert" role="alert">
                {error}
              </p>
            ) : null}
            <button className="ls-btn" type="submit" disabled={pending || !quote.ok || !regionOpen}>
              {pending ? "Opening payment…" : "Pay now"}
            </button>
          </form>
        </Frame>
      ) : null}
    </section>
  );
}
