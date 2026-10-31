import type { Metadata } from "next";
import Link from "next/link";
import { FOUNDING_NOTE, GUARDIANS, HOUSE_LINE, TIERS } from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "House",
  description: "The house for book authors: letters, the library, the launch desk, and the founding seats.",
  alternates: { canonical: absoluteUrl("/story") },
};

const PLATES = ["panel_01.jpg", "panel_09.jpg", "panel_17.jpg", "panel_25.jpg", "panel_33.jpg", "panel_49.jpg"];

export default function HousePage() {
  return (
    <article className="st-page">
      <p className="st-kicker">House</p>
      <h1>The house.</h1>
      <p className="st-lede">{HOUSE_LINE}.</p>
      <img className="st-hero" src="/stories/gallery/panel_56.jpg" alt="" />
      <p className="st-note">{FOUNDING_NOTE}</p>
      <h2>Founding seats</h2>
      <div className="st-plans">
        {TIERS.map((tier) => (
          <article key={tier.id} className="st-card">
            <p className="st-kicker">{tier.name}</p>
            <p className="st-price">${tier.priceUsd.toLocaleString("en-US")}</p>
            <p>{tier.summary}</p>
          </article>
        ))}
      </div>
      <h2>The offices</h2>
      <div className="st-grid">
        {GUARDIANS.map((guardian, index) => (
          <article key={guardian.key} className="st-card">
            <img className="st-hero" src={`/stories/gallery/${PLATES[index] ?? "panel_01.jpg"}`} alt="" />
            <h3>
              {guardian.name}, {guardian.office}
            </h3>
            <p className="st-note">{guardian.duty}</p>
          </article>
        ))}
      </div>
      <div className="st-actions">
        <Link className="st-btn" href="/sagas">
          Series
        </Link>
        <Link className="st-btn st-btn-ghost" href="/seats">
          Seats
        </Link>
        <Link className="st-btn st-btn-ghost" href="/letters">
          Letters
        </Link>
        <Link className="st-btn st-btn-ghost" href="/gallery">
          Gallery
        </Link>
        <Link className="st-btn st-btn-ghost" href="/netherfiend/halloween">
          Seat ledger
        </Link>
      </div>
    </article>
  );
}
