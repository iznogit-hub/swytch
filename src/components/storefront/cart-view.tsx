"use client";

import Link from "next/link";
import { bookBySlug, priceLabel } from "@/config/bookstore";
import { BRAND_NAME, offerBySlug } from "@/config/storefront";
import { formatMinor } from "@/lib/shop/money";
import { useCart } from "@/components/storefront/cart";
import { Frame } from "@/components/storefront/frame";
import { quoteCart } from "@/lib/shop/quote";

export function CartView() {
  const cart = useCart();
  const inr = quoteCart(cart.items, "INR");
  const usd = quoteCart(cart.items, "USD");

  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Cart</p>
        <h1>What you are carrying.</h1>
      </header>
      {!cart.ready ? <p>Opening the cart.</p> : null}
      {cart.ready && cart.items.length === 0 ? (
        <Frame>
          <p>The cart is empty. {BRAND_NAME} is free and is not sold here.</p>
          <div className="ls-actions">
            <Link className="ls-btn" href="/catalog">
              Browse the shelf
            </Link>
          </div>
        </Frame>
      ) : null}
      {cart.ready && cart.items.length > 0 ? (
        <Frame>
          <ul className="ls-cart-list">
            {cart.items.map((line) => {
              const book = bookBySlug(line.slug);
              const offer = offerBySlug(line.slug);
              const title = book?.title || offer?.title;
              if (!title) return null;
              return (
                <li key={line.slug} className="ls-cart-line">
                  <div>
                    <h2>{book ? <Link href={`/books/${book.slug}`}>{title}</Link> : title}</h2>
                    <p>{book ? book.author : "House seat"}</p>
                    <p>
                      {book
                        ? priceLabel(book)
                        : offer
                          ? `${formatMinor(offer.priceUsdCents, "USD")} · ${formatMinor(offer.priceInr * 100, "INR")}`
                          : ""}
                    </p>
                  </div>
                  <div className="ls-qty">
                    <button type="button" onClick={() => cart.setQuantity(line.slug, line.quantity - 1)} aria-label={`Fewer copies of ${title}`}>
                      −
                    </button>
                    <span>{line.quantity}</span>
                    <button type="button" onClick={() => cart.setQuantity(line.slug, line.quantity + 1)} aria-label={`More copies of ${title}`}>
                      +
                    </button>
                    <button type="button" onClick={() => cart.remove(line.slug)}>
                      Remove
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          {inr.ok && usd.ok ? (
            <p>
              India {formatMinor(inr.amountMinor, "INR")}. International {formatMinor(usd.amountMinor, "USD")}.
            </p>
          ) : (
            <p>One of these titles cannot be sold. Remove it and the total will return.</p>
          )}
          <div className="ls-actions">
            <Link className="ls-btn" href="/checkout">
              Continue to checkout
            </Link>
            <Link className="ls-btn ls-btn-ghost" href="/catalog">
              Keep browsing
            </Link>
          </div>
        </Frame>
      ) : null}
    </section>
  );
}
