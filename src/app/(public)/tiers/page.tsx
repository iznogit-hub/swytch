import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";
import { PRICE_NOTICE, TIERS } from "@/config/storefront";

export const metadata: Metadata = {
  title: "Tiers",
  description: "Placeholder seats for the house: Gate, House, and Throne. Billing is not connected.",
};

export default function TiersPage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Tiers</p>
        <h1>Three seats in the house.</h1>
        <p className="ls-notice">{PRICE_NOTICE}</p>
        <p className="ls-lede">Annual terms are not published. A seat does not charge a card.</p>
      </header>
      <div className="ls-grid ls-grid-3">
        {TIERS.map((tier) => (
          <Frame key={tier.id}>
            <p className="ls-mark ls-mark-placeholder">Placeholder</p>
            <h2>{tier.name}</h2>
            <p className="ls-price">
              ${tier.price} <span>{tier.cadence}</span>
            </p>
            <p>{tier.summary}</p>
            <ul className="ls-list">
              {tier.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Frame>
        ))}
      </div>
      <div className="ls-actions">
        <Link className="ls-btn" href="/modules">
          À la carte modules
        </Link>
        <Link className="ls-btn ls-btn-ghost" href="/nazarick/contact">
          Ask about a seat
        </Link>
      </div>
    </section>
  );
}
