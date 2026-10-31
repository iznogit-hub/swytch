import { bookBySlug } from "@/config/bookstore";
import { offerBySlug } from "@/config/storefront";
import { isSampleBoxsetSlug } from "@/lib/linker/load";
import type { Quote, QuotedItem, ShopCurrency } from "@/lib/shop/money";

const MAX_QTY = 9;
const MAX_LINES = 12;

/** Prices come from the shelf. A price sent by the browser is ignored. */
export function quoteCart(lines: unknown, currency: ShopCurrency): Quote {
  if (!Array.isArray(lines) || lines.length === 0) return { ok: false, error: "The cart is empty." };
  if (lines.length > MAX_LINES) return { ok: false, error: "Too many titles." };

  const merged = new Map<string, number>();
  for (const line of lines) {
    if (!line || typeof line !== "object") return { ok: false, error: "A line is unreadable." };
    const slug = (line as { slug?: unknown }).slug;
    const quantity = (line as { quantity?: unknown }).quantity;
    if (typeof slug !== "string" || !/^[a-z0-9-]{1,80}$/.test(slug)) return { ok: false, error: "Unknown book." };
    if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QTY) {
      return { ok: false, error: "Quantity must be from 1 to 9." };
    }
    const next = (merged.get(slug) ?? 0) + quantity;
    if (next > MAX_QTY) return { ok: false, error: "Quantity must be from 1 to 9." };
    if (isSampleBoxsetSlug(slug)) return { ok: false, error: "Sample boxsets are not for sale." };
    merged.set(slug, next);
  }

  const items: QuotedItem[] = [];
  for (const [slug, quantity] of merged) {
    const book = bookBySlug(slug);
    const offer = offerBySlug(slug);
    const priced = book?.forSale
      ? { title: book.title, unitMinor: currency === "INR" ? book.priceInr * 100 : book.priceUsdCents }
      : offer
        ? { title: offer.title, unitMinor: currency === "INR" ? offer.priceInr * 100 : offer.priceUsdCents }
        : null;
    if (!priced || !Number.isInteger(priced.unitMinor) || priced.unitMinor <= 0) {
      return { ok: false, error: "That title is not for sale." };
    }
    items.push({ slug, title: priced.title, quantity, unitMinor: priced.unitMinor });
  }

  const amountMinor = items.reduce((sum, item) => sum + item.unitMinor * item.quantity, 0);
  if (amountMinor <= 0) return { ok: false, error: "That title is not for sale." };
  return { ok: true, currency, amountMinor, items };
}
