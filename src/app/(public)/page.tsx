import type { Metadata } from "next";
import Link from "next/link";
import { CoverPlate } from "@/components/storefront/art";
import { Frame, Rule } from "@/components/storefront/shell";
import {
  CATALOG,
  COMING_SOON,
  FLAGSHIP,
  GUARDIANS,
  HOUSE_NAME,
  MODULES,
  PRESENTED_BY,
  SERVICES,
  TIERS,
} from "@/config/storefront";

export const metadata: Metadata = {
  title: { absolute: "loyalties.space — a house for a book's launch" },
  description:
    "Presented by Swytch. MailerLite funnels, BookFunnel, Kindle, Telegram, ARC teams, and launch campaigns for authors.",
};

export default function HousePage() {
  return (
    <>
      <section className="ls-wrap ls-hero">
        <div>
          <p className="ls-kicker">Presented by {PRESENTED_BY}</p>
          <h1>A house for the whole of a book&apos;s launch.</h1>
          <p className="ls-lede">
            {HOUSE_NAME} keeps the long work between a finished manuscript and a reader who stays: the letters, the
            delivery, the retail desk, the circle, and the week the book is published.
          </p>
          <div className="ls-actions">
            <Link className="ls-btn" href="/tiers">
              View the tiers
            </Link>
            <Link className="ls-btn ls-btn-ghost" href="/nazarick">
              Read the free book
            </Link>
          </div>
        </div>
        <Frame>
          <div className="ls-cover">
            <CoverPlate />
            <p className="ls-cover-note">{FLAGSHIP.coverNote}</p>
            <p className="ls-display" style={{ fontSize: "1.8rem" }}>
              {FLAGSHIP.title}
            </p>
            <p>{FLAGSHIP.author}</p>
          </div>
        </Frame>
      </section>

      <Rule />

      <section className="ls-wrap ls-section" id="services" aria-labelledby="services-title">
        <header>
          <p className="ls-kicker">The pipeline</p>
          <h2 id="services-title">What the house is built to keep.</h2>
          <p>Six rooms. Each one is a part of an author&apos;s launch. Rooms marked coming soon are not yet taking work.</p>
        </header>
        <div className="ls-grid ls-grid-2">
          {SERVICES.map((service) => (
            <Frame key={service.key} className="ls-card">
              <p className="ls-mark">Coming soon</p>
              <h3>{service.name}</h3>
              <p>{service.summary}</p>
            </Frame>
          ))}
        </div>
        <div className="ls-actions">
          <Link className="ls-btn ls-btn-ghost" href="/services">
            Read the rooms
          </Link>
        </div>
      </section>

      <section className="ls-wrap ls-section" id="guardians" aria-labelledby="guardians-title">
        <header>
          <p className="ls-kicker">The guardians</p>
          <h2 id="guardians-title">Named offices, one charge each.</h2>
          <p>The house is staffed by offices. A guardian keeps a single duty, and the duty can be renamed without changing the work.</p>
        </header>
        <div className="ls-grid ls-grid-3">
          {GUARDIANS.map((guardian) => (
            <Frame key={guardian.key} className="ls-guardian">
              <div className="ls-sigil" aria-hidden="true">
                {guardian.name.trim().charAt(0)}
              </div>
              <p className="ls-office">{guardian.office}</p>
              <h3>{guardian.name}</h3>
              <p>{guardian.duty}</p>
            </Frame>
          ))}
        </div>
      </section>

      <section className="ls-wrap ls-section" aria-labelledby="tiers-title">
        <header>
          <p className="ls-kicker">Tiers</p>
          <h2 id="tiers-title">Three seats. Prices not yet published.</h2>
          <p>The names of the seats are set. The amounts are placeholders until the house confirms them.</p>
        </header>
        <div className="ls-grid ls-grid-3">
          {TIERS.map((tier) => (
            <Frame key={tier.id}>
              <p className="ls-mark ls-mark-placeholder">Placeholder</p>
              <h3>{tier.name}</h3>
              <p className="ls-price">
                ${tier.price} <span>{tier.cadence}</span>
              </p>
              <p>{tier.summary}</p>
            </Frame>
          ))}
        </div>
        <div className="ls-actions">
          <Link className="ls-btn" href="/tiers">
            The full seats
          </Link>
          <Link className="ls-btn ls-btn-ghost" href="/modules">
            À la carte modules
          </Link>
        </div>
      </section>

      <section className="ls-wrap ls-section" aria-labelledby="catalog-title">
        <header>
          <p className="ls-kicker">Catalog</p>
          <h2 id="catalog-title">Books across the genres the house keeps.</h2>
          <p>Covers and blurbs below, aside from the free book, are waiting on their authors.</p>
        </header>
        <div className="ls-grid ls-grid-3">
          {CATALOG.slice(0, 6).map((book) => (
            <Frame key={book.slug} className="ls-book">
              <div className="ls-mini" data-wash={book.wash}>
                <CoverPlate />
                <span>{book.href ? "Free to open" : "Cover to come"}</span>
              </div>
              <p className="ls-office">{book.genre}</p>
              <h3>{book.href ? <Link href={book.href}>{book.title}</Link> : book.title}</h3>
              <p>{book.author}</p>
            </Frame>
          ))}
        </div>
        <div className="ls-actions">
          <Link className="ls-btn ls-btn-ghost" href="/catalog">
            The full shelf
          </Link>
        </div>
      </section>

      <section className="ls-wrap ls-section" aria-labelledby="soon-title">
        <header>
          <p className="ls-kicker">Opening soon</p>
          <h2 id="soon-title">Product slots still dark.</h2>
          <p>These desks are named so they can be opened in order. None of them takes an order today.</p>
        </header>
        <div className="ls-grid ls-grid-2">
          {COMING_SOON.map((slot) => (
            <Frame key={slot.name}>
              <p className="ls-mark">Coming soon</p>
              <h3>{slot.name}</h3>
              <p>{slot.detail}</p>
            </Frame>
          ))}
        </div>
      </section>

      <section className="ls-wrap ls-section">
        <Frame>
          <p className="ls-kicker">A free book</p>
          <h2>{FLAGSHIP.title}</h2>
          <p className="ls-lede">{FLAGSHIP.summary}</p>
          <div className="ls-actions">
            <Link className="ls-btn" href="/nazarick">
              Enter Nazarick
            </Link>
            <Link className="ls-btn ls-btn-ghost" href="/modules">
              {MODULES.length} modules, by request
            </Link>
          </div>
        </Frame>
      </section>
    </>
  );
}
