import Link from "next/link";
import { OfferButton } from "@/components/storefront/offer-button";
import {
  FAQS,
  FOUNDING_NOTE,
  MODULES,
  PRICE_NOTICE,
  WEBSITE_INCLUDED,
} from "@/config/storefront";
import { checkoutOpen } from "@/lib/shop/ready";

export async function Plans() {
  const pay = checkoutOpen();

  return (
    <div className="st-page">
      <header>
        <p className="st-kicker">Modules</p>
        <h1>Free reading. Author modules.</h1>
        <p className="st-lede">
          Readers stay on the free shelf. Authors deploy à la carte modules when they want the launch desk.
        </p>
      </header>

      <p className="st-note">{PRICE_NOTICE}</p>
      <p className="st-note">{WEBSITE_INCLUDED}</p>
      <p className="st-note">{FOUNDING_NOTE}</p>

      <div className="st-plans">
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
      </div>

      <h2>Author Desks & Modules</h2>
      <p className="st-note">Each module starts at the price listed below. Full control, direct author checkout.</p>
      <div className="st-grid">
        {MODULES.map((module) => (
          <article key={module.id} className="st-card">
            <h3>{module.name}</h3>
            <p>From ${module.fromUsd.toLocaleString("en-US")}.</p>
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
      </div>
    </div>
  );
}
