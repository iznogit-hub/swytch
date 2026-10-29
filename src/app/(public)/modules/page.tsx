import type { Metadata } from "next";
import Link from "next/link";
import { SagaWalk } from "@/components/comic/saga-walk";
import { OfferButton } from "@/components/storefront/offer-button";
import { MODULES, PRICE_NOTICE } from "@/config/storefront";
import { formatMinor } from "@/lib/shop/money";
import { checkoutOpen } from "@/lib/shop/ready";

export const metadata: Metadata = {
  title: "Modules",
  description: "Saga V, the evergreen shelf, and the single desks a founding author can take from $49.",
};

export default function ModulesPage() {
  const pay = checkoutOpen();
  return (
    <>
      <SagaWalk
        sagaId="saga-5"
        lede="Saga V. The shelf that keeps working after the sprint. The modules below are single desks from that chapter, for the first three founding authors."
      />
      <section className="cb-issue">
        <header className="cb-mast">
          <p className="cb-kicker">À la carte</p>
          <h2>One piece of the desk.</h2>
          <p className="cb-note">{PRICE_NOTICE}</p>
        </header>
        <div className="cb-note-stack">
          {MODULES.map((module) => (
            <article key={module.id} className="cb-caption">
              <h3>{module.name}</h3>
              <p>
                From ${module.fromUsd.toLocaleString("en-US")}. India from {formatMinor(module.fromInr * 100, "INR")}.
              </p>
              <p>{module.summary}</p>
              <OfferButton slug={module.slug} label="Add this module" checkoutOpen={pay} />
            </article>
          ))}
        </div>
        <div className="cb-actions">
          <Link className="ls-btn" href="/tiers">
            Compare the seats, Saga II
          </Link>
        </div>
      </section>
    </>
  );
}
