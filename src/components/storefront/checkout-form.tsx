"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useCart } from "@/components/storefront/cart";
import { Frame } from "@/components/storefront/frame";
import { formatMinor } from "@/lib/shop/money";
import { quoteCart } from "@/lib/shop/quote";

interface RazorpayCheckout {
  open: () => void;
  on: (event: string, handler: () => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayCheckout;
  }
}

async function loadRazorpay(): Promise<void> {
  if (window.Razorpay) return;
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Razorpay did not load."));
    document.body.appendChild(script);
  });
}

export function CheckoutForm({ email }: { email: string }) {
  const cart = useCart();
  const [region, setRegion] = useState<"IN" | "INTL">("INTL");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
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
        body: JSON.stringify({ region, items: cart.items }),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        keyId?: string;
        orderId?: string;
        razorpayOrderId?: string;
        amount?: number;
        currency?: "INR" | "USD";
      };
      if (!response.ok || !payload.keyId || !payload.razorpayOrderId || !payload.orderId || !payload.amount || !payload.currency) {
        setError(payload.error || "The desk could not open payment.");
        setPending(false);
        return;
      }
      await loadRazorpay();
      if (!window.Razorpay) throw new Error("Razorpay did not load.");
      const checkout = new window.Razorpay({
        key: payload.keyId,
        amount: payload.amount,
        currency: payload.currency,
        name: "loyalties.space",
        description: "Netherfiend",
        order_id: payload.razorpayOrderId,
        prefill: { email },
        theme: { color: "#22d3ee" },
        handler: async (result: { razorpay_order_id?: string; razorpay_payment_id?: string; razorpay_signature?: string }) => {
          const confirmed = await fetch("/api/shop/razorpay/confirm", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderId: payload.orderId,
              razorpayOrderId: result.razorpay_order_id,
              razorpayPaymentId: result.razorpay_payment_id,
              razorpaySignature: result.razorpay_signature,
            }),
          });
          if (!confirmed.ok) {
            window.location.assign(`/checkout/return?order_id=${encodeURIComponent(payload.orderId || "")}`);
            return;
          }
          window.location.assign(`/checkout/return?order_id=${encodeURIComponent(payload.orderId || "")}`);
        },
      });
      checkout.on("payment.failed", () => {
        setError("Payment was not completed. Nothing was marked paid.");
        setPending(false);
      });
      checkout.open();
    } catch {
      setError("Payment could not be opened. Nothing was marked paid.");
      setPending(false);
    }
  }

  return (
    <section className="st-page ls-section">
      <header>
        <p className="ls-kicker">Checkout</p>
        <h1>Settle the account.</h1>
        <p className="ls-lede">Signed in as {email}. Razorpay takes the amount from the shelf, in dollars or rupees.</p>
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
              <legend>Currency</legend>
              <label>
                <input type="radio" name="region" value="INTL" checked={region === "INTL"} onChange={() => setRegion("INTL")} />
                US dollars
              </label>
              <label>
                <input type="radio" name="region" value="IN" checked={region === "IN"} onChange={() => setRegion("IN")} />
                Indian rupees
              </label>
            </fieldset>
            {quote.ok ? <p>Due {formatMinor(quote.amountMinor, quote.currency)}.</p> : <p>{quote.error}</p>}
            {error ? (
              <p className="ls-alert" role="alert">
                {error}
              </p>
            ) : null}
            <button className={pending ? "ls-btn st-loading" : "ls-btn"} type="submit" disabled={pending || !quote.ok}>
              {pending ? "Opening payment…" : "Pay now"}
            </button>
          </form>
        </Frame>
      ) : null}
    </section>
  );
}
