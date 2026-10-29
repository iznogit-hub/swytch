import Link from "next/link";
import { OfferButton } from "@/components/storefront/offer-button";
import { PublisherSeal } from "./seal";
import { FOUNDING_NOTE, PRICE_NOTICE, TIERS, WEBSITE_INCLUDED } from "@/config/storefront";
import { formatMinor } from "@/lib/shop/money";
import { checkoutOpen } from "@/lib/shop/ready";
import { Stamp } from "./pieces";
import { SagaWalk } from "./saga-walk";

export function SeatsIssue() {
  const pay = checkoutOpen();
  return (
    <>
    <SagaWalk
      sagaId="saga-2"
      lede="Saga II. After the tollbooth, the first three founding authors take a seat: Initiate, Ascendant, Sovereign."
    />
    <section className="cb-issue">
      <header className="cb-mast">
        <p className="cb-kicker">Seats · Founding three</p>
        <h2>Three seats in the tomb.</h2>
        <p className="cb-lede">The chapter above is the reason the seats exist. The prices below are the desks.</p>
        <p className="cb-note">{PRICE_NOTICE}</p>
        <p className="cb-note">{WEBSITE_INCLUDED}</p>
        <p className="cb-note">{FOUNDING_NOTE}</p>
      </header>
      <div className="cb-seat-wall">
        {TIERS.map((tier) => (
          <article key={tier.id} className={tier.popular ? "cb-seat is-popular" : "cb-seat"} id={tier.id}>
            <div className="cb-seat-seal" aria-hidden="true">
              <PublisherSeal wordmark={false} />
            </div>
            <div className="cb-seat-stamps">
              <Stamp tone="founding">Founding</Stamp>
              {tier.popular ? <Stamp tone="soon">Most called for</Stamp> : null}
            </div>
            <h2>{tier.name}</h2>
            <p className="cb-price">
              ${tier.priceUsd.toLocaleString("en-US")} <span>{tier.cadence}</span>
            </p>
            <p className="cb-inr">India {formatMinor(tier.priceInr * 100, "INR")}</p>
            <p>{tier.summary}</p>
            <ul className="cb-includes">
              {tier.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {pay ? <OfferButton slug={tier.slug} label="Add this seat" checkoutOpen /> : <Stamp tone="soon">Checkout coming soon</Stamp>}
          </article>
        ))}
      </div>
      <div className="cb-actions">
        <Link className="ls-btn ls-btn-ghost" href="/netherfiend">
          The free book
        </Link>
        <Link className="ls-btn ls-btn-ghost" href="/letters">
          Letters
        </Link>
      </div>
    </section>
    </>
  );
}
