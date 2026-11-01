import Link from "next/link";
import { OfferButton } from "@/components/storefront/offer-button";
import { PublisherSeal } from "./seal";
import { FOUNDING_NOTE, PRICE_NOTICE, MODULES, WEBSITE_INCLUDED } from "@/config/storefront";
import { checkoutOpen } from "@/lib/shop/ready";
import { Stamp } from "./pieces";
import { SagaWalk } from "./saga-walk";

export function SeatsIssue() {
  const pay = checkoutOpen();
  return (
    <>
      <SagaWalk
        sagaId="saga-2"
        lede="Saga II. After the Amazon tollbooth, independent authors deploy modular desks: BookFunnel delivery, ARC team legion, custom domain, and Amazon launch campaigns."
      />
      <section className="cb-issue">
        <header className="cb-mast">
          <p className="cb-kicker">Author Modules</p>
          <h2>Direct Author Desks.</h2>
          <p className="cb-lede">The chapter above is the reason direct desks exist. Deploy specialized modules without giving up 70% royalties.</p>
          <p className="cb-note">{PRICE_NOTICE}</p>
          <p className="cb-note">{WEBSITE_INCLUDED}</p>
          <p className="cb-note">{FOUNDING_NOTE}</p>
        </header>
        <div className="cb-seat-wall">
          {MODULES.map((module) => (
            <article key={module.id} className="cb-seat" id={module.id}>
              <div className="cb-seat-seal" aria-hidden="true">
                <PublisherSeal wordmark={false} />
              </div>
              <div className="cb-seat-stamps">
                <Stamp tone="founding">Module</Stamp>
              </div>
              <h2>{module.name}</h2>
              <p className="cb-price">
                ${module.fromUsd.toLocaleString("en-US")} <span>desk</span>
              </p>
              <p>{module.summary}</p>
              {pay ? <OfferButton slug={module.slug} label="Add this module" checkoutOpen /> : <Stamp tone="soon">Checkout coming soon</Stamp>}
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
