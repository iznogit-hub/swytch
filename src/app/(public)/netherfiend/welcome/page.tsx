import type { Metadata } from "next";
import Link from "next/link";
import { SagaPath } from "@/components/comic/saga-walk";
import { TIERS, WEBSITE_INCLUDED } from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Welcome",
  description: "The seven issues, and a place for the first three founding authors. Every seat includes a site and a purchased domain.",
  alternates: { canonical: absoluteUrl("/netherfiend/welcome") },
};

export default function WelcomePage() {
  return (
    <>
      <SagaPath lede="The house has a place for the first three founding authors. Walk the issues, then take a seat." />
      <section className="cb-issue">
        <header className="cb-mast">
          <p className="cb-kicker">Welcome</p>
          <h2>The house has your place.</h2>
          <p className="cb-lede">{WEBSITE_INCLUDED}</p>
        </header>
        <div className="cb-note-stack">
          {TIERS.map((tier) => (
            <article key={tier.id} className="cb-caption">
              <h3>{tier.name}</h3>
              <p className="cb-price">${tier.priceUsd.toLocaleString("en-US")}</p>
              <p>{tier.summary}</p>
            </article>
          ))}
        </div>
        <div className="cb-actions">
          <Link className="ls-btn" href="/tiers">
            Saga II, the seats
          </Link>
          <Link className="ls-btn ls-btn-ghost" href="/library">
            Saga IV, the library
          </Link>
        </div>
      </section>
    </>
  );
}
