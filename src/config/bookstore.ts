/**
 * Typed shelf for the loyalties.space bookstore.
 * Titles follow the public catalog. Prices are seed figures: change them here.
 * Nothing is scraped. The free book stays off the cart.
 */

import { CATALOG, type CatalogBook } from "@/config/storefront";
import { formatMinor } from "@/lib/shop/money";

export interface ShelfBook {
  slug: string;
  title: string;
  author: string;
  genre: string;
  note: string;
  wash: CatalogBook["wash"];
  /** Whole rupees. Zero when the book is not for sale. */
  priceInr: number;
  /** US cents. Zero when the book is not for sale. */
  priceUsdCents: number;
  forSale: boolean;
}

const SEED_PRICES: Record<string, { inr: number; usdCents: number }> = {
  "salt-vow": { inr: 349, usdCents: 499 },
  "glass-alibi": { inr: 399, usdCents: 599 },
  "quiet-houses": { inr: 299, usdCents: 449 },
  "last-meridian": { inr: 449, usdCents: 649 },
  "red-winter": { inr: 349, usdCents: 499 },
  "copper-ledger": { inr: 399, usdCents: 599 },
  "ordinary-saints": { inr: 299, usdCents: 449 },
  "river-kept": { inr: 349, usdCents: 499 },
  "banner-bone": { inr: 399, usdCents: 599 },
  "pale-court": { inr: 449, usdCents: 649 },
  "second-crown": { inr: 299, usdCents: 449 },
};

export const SHELF: ShelfBook[] = CATALOG.map((book) => {
  const seed = SEED_PRICES[book.slug];
  const forSale = Boolean(seed);
  return {
    slug: book.slug,
    title: book.title,
    author: book.author,
    genre: book.genre,
    note: book.note,
    wash: book.wash,
    priceInr: forSale ? seed.inr : 0,
    priceUsdCents: forSale ? seed.usdCents : 0,
    forSale,
  };
});

export function bookBySlug(slug: string): ShelfBook | undefined {
  return SHELF.find((book) => book.slug === slug);
}

export function priceLabel(book: ShelfBook): string {
  if (!book.forSale) return "Free";
  return `${formatMinor(book.priceInr * 100, "INR")} · ${formatMinor(book.priceUsdCents, "USD")}`;
}

export const BOOK_PRICE_NOTICE =
  "Placeholder seed prices, filed in the house config until each author names a final price. Netherfiend is free. The other titles are not live offers. India pays in rupees. Everywhere else pays in dollars. The server sets the amount.";
