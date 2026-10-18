import type { Metadata } from "next";
import Link from "next/link";
import { OfferButton } from "@/components/storefront/offer-button";
import { Frame } from "@/components/storefront/shell";
import { MODULES, PRICE_NOTICE } from "@/config/storefront";
import { formatMinor } from "@/lib/shop/money";
import { checkoutOpen } from "@/lib/shop/ready";

export const metadata: Metadata = {
  title: "Modules",
  description: "À la carte author-marketing modules from $250 to $900.",
};

export default function ModulesPage() {
  const pay = checkoutOpen();
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">À la carte</p>
        <h1>One piece of the pipeline.</h1>
        <p className="ls-notice">{PRICE_NOTICE}</p>
        <p className="ls-lede">Each module starts at the figure below. A strategy call can widen the scope before you pay.</p>
      </header>
      <div className="ls-grid ls-grid-2">
        {MODULES.map((module) => (
          <Frame key={module.id}>
            <h2 className="ls-card-title">{module.name}</h2>
            <p className="ls-price">
              From ${module.fromUsd.toLocaleString("en-US")} <span>starting price</span>
            </p>
            <p>India from {formatMinor(module.fromInr * 100, "INR")}</p>
            <p>{module.summary}</p>
            <OfferButton slug={module.slug} label="Add this module" checkoutOpen={pay} />
          </Frame>
        ))}
      </div>
      <div className="ls-actions">
        <Link className="ls-btn" href="/tiers">
          Compare the seats
        </Link>
        <Link className="ls-btn ls-btn-ghost" href="/netherfiend/authors/apply">
          Book a strategy call
        </Link>
      </div>
    </section>
  );
}
