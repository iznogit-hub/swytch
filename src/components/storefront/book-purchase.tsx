"use client";

import Link from "next/link";
import { useCart } from "@/components/storefront/cart";
import { BOOK_HREF } from "@/config/storefront";

export function BookPurchase({ slug, forSale }: { slug: string; forSale: boolean }) {
  const cart = useCart();
  if (!forSale) {
    return (
      <div className="ls-actions">
        <Link className="ls-btn" href={BOOK_HREF}>
          Request the free book
        </Link>
      </div>
    );
  }
  const held = cart.ready && cart.items.some((line) => line.slug === slug);
  return (
    <div className="ls-actions">
      <button className="ls-btn" type="button" onClick={() => cart.add(slug)}>
        {held ? "Add another copy" : "Add to the cart"}
      </button>
      {held ? (
        <Link className="ls-btn ls-btn-ghost" href="/cart">
          Open the cart
        </Link>
      ) : null}
    </div>
  );
}
