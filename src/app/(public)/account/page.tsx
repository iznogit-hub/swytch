import type { Metadata } from "next";
import Link from "next/link";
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

  if (!email) {
    return (
      <section className="ls-wrap ls-section">
        <header>
          <p className="ls-kicker">Reader Desk</p>
          <h1>Guest Account &amp; Reading Room</h1>
          <p className="ls-lede">
            Sign-in is currently bypassed. You have unrestricted access to all 7 Sagas comic chapters, the Daily Premiere, author storefronts, and reading rooms.
          </p>
        </header>

        <Frame>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <p style={{ fontWeight: 600, color: "#1e293b", margin: 0 }}>
              ★ Reader status: <strong>Sovereign Guest</strong>. Your daily stamps, Pandora serial unlocks, and reader points are stored locally in your browser session.
            </p>
            <div className="ls-actions" style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 8 }}>
              <Link className="ls-btn" href="/">
                Browse 7 Sagas Comic
              </Link>
              <Link className="ls-btn" href="/premiere">
                Daily Premiere
              </Link>
              <Link className="ls-btn ls-btn-ghost" href="/catalog">
                Bookstore Shelf
              </Link>
              <Link className="ls-btn ls-btn-ghost" href="/read/netherfiend">
                Read Netherfiend Free
              </Link>
            </div>
          </div>
        </Frame>
      </section>
    );
  }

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
