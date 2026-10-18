import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";
import { BRAND_NAME, GUARDIANS, PIPELINE_LINE, SERVICES } from "@/config/storefront";

export const metadata: Metadata = {
  title: "Services",
  description: "Done-for-you author marketing. Research, letters, BookFunnel, ARC teams, Amazon, Telegram, and weekly reports.",
};

export default function ServicesPage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">For US authors</p>
        <h1>The marketing runs while you write.</h1>
        <p className="ls-lede">
          {PIPELINE_LINE} The guardians of the Great Tomb of {BRAND_NAME} do the work of a launch desk: the research,
          the words, the letters, the delivery, the retail week, and the report that comes back to you.
        </p>
      </header>
      <div className="ls-grid">
        {SERVICES.map((service) => (
          <Frame key={service.key}>
            <h2 className="ls-card-title">{service.name}</h2>
            <p className="ls-lede">{service.detail}</p>
          </Frame>
        ))}
      </div>
      <header style={{ marginTop: 36 }}>
        <p className="ls-kicker">The guardians</p>
        <h2>Named offices, one pipeline.</h2>
      </header>
      <div className="ls-grid ls-grid-2">
        {GUARDIANS.map((guardian) => (
          <Frame key={guardian.key}>
            <p className="ls-office">{guardian.office}</p>
            <h3>{guardian.name}</h3>
            <p>{guardian.duty}</p>
          </Frame>
        ))}
      </div>
      <div className="ls-actions">
        <Link className="ls-btn" href="/netherfiend/authors/apply">
          Book a strategy call
        </Link>
        <Link className="ls-btn ls-btn-ghost" href="/tiers">
          See the seats
        </Link>
      </div>
    </section>
  );
}
