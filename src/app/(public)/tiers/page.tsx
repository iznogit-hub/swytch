import type { Metadata } from "next";
import Link from "next/link";
import { Crest } from "@/components/nazarick/crest";
import { OfferButton } from "@/components/storefront/offer-button";
import { Frame } from "@/components/storefront/shell";
import { FOUNDING_NOTE, PRICE_NOTICE, TIERS, WEBSITE_INCLUDED } from "@/config/storefront";
import { formatMinor } from "@/lib/shop/money";
import { checkoutOpen } from "@/lib/shop/ready";

export const metadata: Metadata = {
  title: "Tiers",
  description: "Founding seats: Initiate $199, Ascendant $999, Sovereign $1,999. Each includes a hosted author website and a purchased custom domain.",
  alternates: { canonical: "https://www.loyalties.space/tiers" },
};

export default function TiersPage() {
  const pay = checkoutOpen();
  return (
    <section className="ls-wrap ls-section">
      <header className="ls-rise">
        <p className="ls-kicker">Founding cohort</p>
        <h1>Three seats in the tomb.</h1>
        <p className="ls-lede">Initiate, Ascendant, Sovereign. Ten authors. The middle seat is the one the house expects to be asked for.</p>
        <p className="ls-notice">{PRICE_NOTICE}</p>
        <p className="ls-notice">{WEBSITE_INCLUDED}</p>
        <p className="ls-note">{FOUNDING_NOTE}</p>
      </header>
      <div className="ls-tier-stair">
        {TIERS.map((tier) => (
          <Frame key={tier.id} className={tier.popular ? "ls-tier ls-tier-popular" : "ls-tier"} >
            <div className="ls-tier-seal" aria-hidden="true">
              <Crest className="ls-tier-crest" />
              <span>{tier.name.slice(0, 1)}</span>
            </div>
            {tier.popular ? <p className="ls-mark">Most called for</p> : <p className="ls-office">Founding seat</p>}
            <h2 id={tier.id}>{tier.name}</h2>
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
            <OfferButton slug={tier.slug} label={pay ? "Add this seat" : "Checkout coming soon"} checkoutOpen={pay} />
          </Frame>
        ))}
      </div>
      <div className="ls-actions">
        <Link className="ls-btn" href="/netherfiend/halloween">
          The Halloween vigil
        </Link>
        <Link className="ls-btn ls-btn-ghost" href="/modules">
          À la carte, $49 to $299
        </Link>
        <Link className="ls-btn ls-btn-ghost" href="/netherfiend/authors/apply">
          Book a strategy call
        </Link>
      </div>
    </section>
  );
}
