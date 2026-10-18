import type { Metadata } from "next";
import Link from "next/link";
import { OfferButton } from "@/components/storefront/offer-button";
import { Frame } from "@/components/storefront/shell";
import { PRICE_NOTICE, TIERS } from "@/config/storefront";
import { formatMinor } from "@/lib/shop/money";
import { checkoutOpen } from "@/lib/shop/ready";

export const metadata: Metadata = {
  title: "Tiers",
  description: "Initiate $1,500, Ascendant $3,500, Sovereign $7,500. Each seat includes a free author website.",
};

export default function TiersPage() {
  const pay = checkoutOpen();
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Pricing</p>
        <h1>Three seats. A website with every one.</h1>
        <p className="ls-notice">{PRICE_NOTICE}</p>
      </header>
      <div className="ls-grid ls-grid-3">
        {TIERS.map((tier) => (
          <Frame key={tier.id}>
            {tier.popular ? <p className="ls-mark">Most popular</p> : null}
            <h2>{tier.name}</h2>
            <p className="ls-price">
              ${tier.priceUsd.toLocaleString("en-US")} <span>{tier.cadence}</span>
            </p>
            <p>India {formatMinor(tier.priceInr * 100, "INR")}</p>
            <p>{tier.summary}</p>
            <ul className="ls-list">
              {tier.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <OfferButton slug={tier.slug} label="Add this seat" checkoutOpen={pay} />
          </Frame>
        ))}
      </div>
      <div className="ls-actions">
        <Link className="ls-btn" href="/modules">
          À la carte modules
        </Link>
        <Link className="ls-btn ls-btn-ghost" href="/netherfiend/authors/apply">
          Book a strategy call
        </Link>
      </div>
    </section>
  );
}
