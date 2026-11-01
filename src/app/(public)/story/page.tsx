import type { Metadata } from "next";
import Link from "next/link";
import { FOUNDING_NOTE, GUARDIANS, HOUSE_LINE, MODULES } from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "House",
  description: "The house for book authors: letters, the library, the launch desk, and author modules.",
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
      <h2>Author Modules</h2>
      <div className="st-grid">
        {MODULES.slice(0, 6).map((module) => (
          <article key={module.id} className="st-card">
            <p className="st-kicker">{module.name}</p>
            <p className="st-price">From ${module.fromUsd.toLocaleString("en-US")}</p>
            <p>{module.summary}</p>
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
        <Link className="st-btn st-btn-ghost" href="/modules">
          Modules
        </Link>
        <Link className="st-btn st-btn-ghost" href="/letters">
          Letters
        </Link>
      </div>
    </article>
  );
}
