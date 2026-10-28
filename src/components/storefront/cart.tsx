"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { bookBySlug } from "@/config/bookstore";
import { offerBySlug } from "@/config/storefront";

const KEY = "ls-cart";
const MAX_QTY = 9;

export interface CartLine {
  slug: string;
  quantity: number;
}

interface CartApi {
  ready: boolean;
  items: CartLine[];
  count: number;
  add: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartApi | null>(null);

function sanitize(value: unknown): CartLine[] {
  if (!Array.isArray(value)) return [];
  const merged = new Map<string, number>();
  for (const line of value) {
    if (!line || typeof line !== "object") continue;
    const slug = (line as { slug?: unknown }).slug;
    const quantity = (line as { quantity?: unknown }).quantity;
    if (typeof slug !== "string" || (!bookBySlug(slug)?.forSale && !offerBySlug(slug))) continue;
    if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1) continue;
    merged.set(slug, Math.min(MAX_QTY, (merged.get(slug) ?? 0) + quantity));
  }
  return [...merged.entries()].map(([slug, quantity]) => ({ slug, quantity }));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setItems(sanitize(JSON.parse(localStorage.getItem(KEY) || "[]")));
    } catch {
      setItems([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, ready]);

  const api = useMemo<CartApi>(
    () => ({
      ready,
      items,
      count: items.reduce((sum, line) => sum + line.quantity, 0),
      add(slug) {
        if (!bookBySlug(slug)?.forSale && !offerBySlug(slug)) return;
        setItems((current) => {
          const next = sanitize(current);
          const found = next.find((line) => line.slug === slug);
          if (found) found.quantity = Math.min(MAX_QTY, found.quantity + 1);
          else next.push({ slug, quantity: 1 });
          return [...next];
        });
      },
      setQuantity(slug, quantity) {
        setItems((current) => sanitize(current.map((line) => (line.slug === slug ? { ...line, quantity } : line))));
      },
      remove(slug) {
        setItems((current) => current.filter((line) => line.slug !== slug));
      },
      clear() {
        setItems([]);
      },
    }),
    [items, ready],
  );

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart(): CartApi {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("Cart is only available inside the house shell.");
  return cart;
}

export function CartLink() {
  const cart = useCart();
  const count = cart.ready ? cart.count : 0;
  return (
    <Link href="/cart" className="ls-cart-pill" title="View Author Sovereignty Cart">
      <span>🛒 CART</span>
      <span className="ls-cart-count" aria-live="polite">
        {count}
      </span>
    </Link>
  );
}
