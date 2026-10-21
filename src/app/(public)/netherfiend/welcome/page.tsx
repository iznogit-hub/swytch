import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";
import { EXTRAS, TIERS, TIMELINE, WEBSITE_INCLUDED } from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Welcome",
  description: "Any of the three packages includes an author website hosted here and a purchased custom domain.",
  alternates: { canonical: absoluteUrl("/netherfiend/welcome") },
};

export default function WelcomePage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Welcome</p>
        <h1>The house has your place.</h1>
        <p className="ls-lede">{WEBSITE_INCLUDED}</p>
      </header>
      <div className="ls-grid ls-grid-3">
        {TIERS.map((tier) => (
          <Frame key={tier.id}>
            <h2>{tier.name}</h2>
            <p className="ls-price">${tier.priceUsd.toLocaleString("en-US")}</p>
            <p>Includes the hosted site and the purchased domain.</p>
          </Frame>
        ))}
      </div>
      <h2>The six steps</h2>
      <ol className="ls-grid">
        {TIMELINE.map((step, index) => (
          <Frame key={step.name}>
            <p className="ls-office">Step {index + 1}</p>
            <h3>{step.name}</h3>
            <p>{step.detail}</p>
          </Frame>
        ))}
      </ol>
      <h2>Included, and what comes later</h2>
      <div className="ls-grid ls-grid-3">
        {EXTRAS.map((extra) => (
          <Frame key={extra.name}>
            <p className="ls-mark">{extra.status}</p>
            <h3>{extra.name}</h3>
            <p>{extra.detail}</p>
          </Frame>
        ))}
      </div>
      <div className="ls-actions">
        <Link className="ls-btn" href="/tiers">
          See the seats
        </Link>
        <Link className="ls-btn ls-btn-ghost" href="/library">
          Read in the library
        </Link>
      </div>
    </section>
  );
}
