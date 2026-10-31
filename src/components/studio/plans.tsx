import Link from "next/link";
import { OfferButton } from "@/components/storefront/offer-button";
import {
  FAQS,
  FOUNDING_NOTE,
  MODULES,
  PRICE_NOTICE,
  TIERS,
  WEBSITE_INCLUDED,
} from "@/config/storefront";
import { foundingSeats } from "@/lib/campaign/seats";
import { formatMinor } from "@/lib/shop/money";
import { checkoutOpen } from "@/lib/shop/ready";

export async function Plans() {
  const pay = checkoutOpen();
  const ledger = await foundingSeats();

  return (
    <div className="st-page">
      <header>
        <p className="st-kicker">Seats</p>
        <h1>Free reading. Paid seats.</h1>
        <p className="st-lede">
          Readers stay on the free shelf. Authors take a founding seat when they want the launch desk. Prices below are the ones on file.
        </p>
      </header>

      <p className="st-note">{PRICE_NOTICE}</p>
      <p className="st-note">{WEBSITE_INCLUDED}</p>
      <p className="st-note">{FOUNDING_NOTE}</p>
      <p className="st-note">
        {ledger
          ? `Ledger: ${ledger.taken} paid ${ledger.taken === 1 ? "seat" : "seats"} of ${ledger.limit}. ${ledger.remaining} remain.`
          : "Placeholder. This page will not guess how many seats remain until the ledger can be read."}
      </p>

      <div className="st-plans st-plans-4">
        <article className="st-plan" id="reader">
          <p className="st-kicker">Reader</p>
          <h2>Free</h2>
          <p className="st-price">
            $0 <span>the shelves</span>
          </p>
          <p>Public-domain editions in the library, and the free book. No email is required to read.</p>
          <div className="st-actions">
            <Link className="st-btn" href="/library">
              Go to the library
            </Link>
          </div>
        </article>
        {TIERS.map((tier) => (
          <article key={tier.id} id={tier.id} className={tier.popular ? "st-plan is-popular" : "st-plan"}>
            <p className="st-kicker">{tier.popular ? "Most called for" : "Founding seat"}</p>
            <h2>{tier.name}</h2>
            <p className="st-price">
              ${tier.priceUsd.toLocaleString("en-US")} <span>{tier.cadence}</span>
            </p>
            <p className="st-note">India {formatMinor(tier.priceInr * 100, "INR")}</p>
            <p>{tier.summary}</p>
            <ul className="cb-includes">
              {tier.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <OfferButton slug={tier.slug} label="Add this seat" checkoutOpen={pay} />
          </article>
        ))}
      </div>

      <h2>Single modules</h2>
      <p className="st-note">Each module starts at the price already listed. A wider scope is a conversation before anyone pays.</p>
      <div className="st-grid">
        {MODULES.map((module) => (
          <article key={module.id} className="st-card">
            <h3>{module.name}</h3>
            <p>
              From ${module.fromUsd.toLocaleString("en-US")}. India from {formatMinor(module.fromInr * 100, "INR")}.
            </p>
            <p className="st-note">{module.summary}</p>
            <OfferButton slug={module.slug} label="Add this module" checkoutOpen={pay} />
          </article>
        ))}
      </div>

      <h2>Questions</h2>
      <div className="st-grid">
        {FAQS.map((item) => (
          <article key={item.q} className="st-card">
            <h3>{item.q}</h3>
            <p className="st-note">{item.a}</p>
          </article>
        ))}
      </div>

      <div className="st-actions">
        <Link className="st-btn st-btn-ghost" href="/netherfiend">
          The free book
        </Link>
        <Link className="st-btn st-btn-ghost" href="/letters">
          Letters
        </Link>
        <Link className="st-btn" href="/checkout">
          Checkout
        </Link>
        <Link className="st-btn st-btn-ghost" href="/services">
          Services
        </Link>
      </div>
    </div>
  );
}
