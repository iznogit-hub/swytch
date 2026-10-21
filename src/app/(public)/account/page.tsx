import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { readerSession } from "@/auth";
import { Frame } from "@/components/storefront/shell";
import { withDb } from "@/lib/db-ready";
import { formatMinor, type ShopCurrency } from "@/lib/shop/money";
import { signOutReader } from "@/lib/shop/sign-in-actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Account", description: "Your loyalties.space orders." };

export default async function AccountPage() {
  const session = await readerSession();
  const email = session?.user?.email;
  if (!email) redirect("/sign-in?callbackUrl=/account");
  const ledger = await withDb((db) =>
    db.shopOrder.findMany({
      where: { email },
      include: { items: true },
      orderBy: { createdAt: "desc" },
      take: 50,
    }),
  );

  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Account</p>
        <h1>Your orders.</h1>
        <p className="ls-lede">{session.user.email}</p>
      </header>
      {!ledger.ok ? (
        <Frame>
          <p>The order book is not connected. This page will not invent a history.</p>
        </Frame>
      ) : ledger.value.length === 0 ? (
        <Frame>
          <p>No orders yet.</p>
          <Link className="ls-btn" href="/catalog">
            Browse the shelf
          </Link>
        </Frame>
      ) : (
        <Frame>
          <ul className="ls-cart-list">
            {ledger.value.map((order) => {
              const currency: ShopCurrency = order.currency === "USD" ? "USD" : "INR";
              return (
                <li key={order.id} className="ls-cart-line">
                  <h2>{order.items.map((item) => `${item.title} × ${item.quantity}`).join(", ")}</h2>
                  <p>
                    {formatMinor(order.amountMinor, currency)} · {order.provider} · {order.status}
                  </p>
                  <p>{order.createdAt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
                </li>
              );
            })}
          </ul>
        </Frame>
      )}
      <form action={signOutReader} className="ls-actions">
        <button className="ls-btn ls-btn-ghost" type="submit">
          Sign out
        </button>
      </form>
    </section>
  );
}
