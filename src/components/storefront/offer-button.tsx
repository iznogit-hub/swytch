"use client";

import Link from "next/link";
import { useCart } from "@/components/storefront/cart";

export function OfferButton({ slug, label, checkoutOpen }: { slug: string; label: string; checkoutOpen: boolean }) {
  const cart = useCart();
  if (!checkoutOpen) {
    return <p className="ls-note">Checkout coming soon.</p>;
  }
  const held = cart.ready && cart.items.some((line) => line.slug === slug);
  return (
    <div className="ls-actions">
      <button className="ls-btn" type="button" onClick={() => cart.add(slug)} disabled={held}>
        {held ? "In the cart" : label}
      </button>
      {held ? (
        <Link className="ls-btn" href="/checkout">
          Pay at checkout
        </Link>
      ) : null}
    </div>
  );
}
