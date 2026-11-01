import type { Metadata } from "next";
import Link from "next/link";
import { GUARDIANS, SERVICES } from "@/config/storefront";

export const metadata: Metadata = {
  title: "Services",
  description: "Letters, delivery, advance readers, and the retail week for founding authors.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="st-page">
        <header className="cb-mast">
          <p className="cb-kicker">The desks</p>
          <h2>What the house keeps.</h2>
        </header>
        <div className="cb-note-stack">
          {SERVICES.map((service) => (
            <p key={service.key} className="cb-caption">
              <strong>{service.name}.</strong> {service.detail}
            </p>
          ))}
        </div>
        <h2>The offices</h2>
        <div className="st-grid">
          {GUARDIANS.map((guardian, index) => (
            <article key={guardian.key} className="st-card">
              <img className="st-hero" src={`/stories/gallery/panel_${String(index * 8 + 1).padStart(2, "0")}.jpg`} alt="" />
              <h3>
                {guardian.name}, {guardian.office}
              </h3>
              <p className="st-note">{guardian.duty}</p>
            </article>
          ))}
        </div>
        <div className="cb-actions">
          <Link className="ls-btn" href="/netherfiend/authors/apply">
            Book a strategy call
          </Link>
          <Link className="ls-btn ls-btn-ghost" href="/modules">
            Browse Author Modules
          </Link>
        </div>
      </section>
    </>
  );
}
