import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";
import { MODULES, PRICE_NOTICE } from "@/config/storefront";

export const metadata: Metadata = {
  title: "Modules",
  description: "À la carte modules for authors. Prices are placeholders and billing is not connected.",
};

export default function ModulesPage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">À la carte</p>
        <h1>Modules, taken one at a time.</h1>
        <p className="ls-notice">{PRICE_NOTICE}</p>
        <p className="ls-lede">Order a single piece of the pipeline without taking a seat. The figures below are not final.</p>
      </header>
      <div className="ls-grid ls-grid-2">
        {MODULES.map((module) => (
          <Frame key={module.id}>
            <p className="ls-mark ls-mark-placeholder">Placeholder</p>
            <h2 className="ls-card-title">{module.name}</h2>
            <p className="ls-price">
              ${module.price} <span>{module.cadence}</span>
            </p>
            <p>{module.summary}</p>
          </Frame>
        ))}
      </div>
      <div className="ls-actions">
        <Link className="ls-btn" href="/tiers">
          Compare the seats
        </Link>
        <Link className="ls-btn ls-btn-ghost" href="/nazarick/contact">
          Write to the house
        </Link>
      </div>
    </section>
  );
}
