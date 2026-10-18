import type { Metadata } from "next";
import { CartView } from "@/components/storefront/cart-view";

export const metadata: Metadata = { title: "Cart", description: "The books you are carrying to checkout." };

export default function CartPage() {
  return <CartView />;
}
