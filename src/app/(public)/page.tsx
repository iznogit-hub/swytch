import type { Metadata } from "next";
import Link from "next/link";
import { CoverPlate } from "@/components/storefront/art";
import { Frame, Rule } from "@/components/storefront/shell";
import { SHELF, priceLabel } from "@/config/bookstore";
import { OfferButton } from "@/components/storefront/offer-button";
import { Crest } from "@/components/nazarick/crest";
import { BOOK_HREF, BRAND_NAME, COMING_SOON, EXTRAS, FLAGSHIP, FOUNDING_NOTE, GUARDIANS, HOUSE_LINE, HOUSE_NAME, PIPELINE_LINE, SERVICES, TIERS, WEBSITE_INCLUDED } from "@/config/storefront";
import { checkoutOpen } from "@/lib/shop/ready";

export const metadata: Metadata = {
  title: { absolute: "loyalties.space — a house for a book's launch" },
  description:
    "loyalties.space is the marketing agency for book authors. MailerLite funnels, BookFunnel, Kindle, Telegram, ARC teams, and launch campaigns.",
};

export default function HousePage() {
  const pay = checkoutOpen();
  return (
    <>
      <section className="ls-wrap ls-hero">
        <div>
          <p className="ls-kicker">{HOUSE_LINE}</p>
          <h1>A house for the whole of a book&apos;s launch.</h1>
          <p className="ls-lede">
            {HOUSE_NAME} keeps the long work between a finished manuscript and a reader who stays: the letters, the
            delivery, the retail desk, the circle, and the week the book is published.
          </p>
          <div className="ls-actions">
            <Link className="ls-btn" href="/tiers">
              View the tiers
            </Link>
            <Link className="ls-btn ls-btn-ghost" href="/library">
              Enter the library
            </Link>
            <Link className="ls-btn ls-btn-ghost" href="/netherfiend/halloween">
              Halloween vigil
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
          <p>{PIPELINE_LINE} The guardians keep the pipeline. You approve the voice.</p>
        </header>
        <div className="ls-grid ls-grid-2">
          {SERVICES.slice(0, 6).map((service) => (
            <Frame key={service.key} className="ls-card">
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
          <h2 id="tiers-title">Three seats. Each one includes a hosted site and a purchased domain.</h2>
          <p>{WEBSITE_INCLUDED}</p>
          <p className="ls-note">{FOUNDING_NOTE}</p>
        </header>
        <div className="ls-tier-stair">
          {TIERS.map((tier) => (
            <Frame key={tier.id} className={tier.popular ? "ls-tier ls-tier-popular" : "ls-tier"}>
              <div className="ls-tier-seal" aria-hidden="true">
                <Crest className="ls-tier-crest" />
                <span>{tier.name.slice(0, 1)}</span>
              </div>
              {tier.popular ? <p className="ls-mark">Most called for</p> : <p className="ls-office">Founding seat</p>}
              <h3>{tier.name}</h3>
              <p className="ls-price">
                ${tier.priceUsd.toLocaleString("en-US")} <span>{tier.cadence}</span>
              </p>
              <p>{tier.summary}</p>
              <OfferButton slug={tier.slug} label="Add this seat" checkoutOpen={pay} />
            </Frame>
          ))}
        </div>
        <div className="ls-grid ls-grid-3" style={{ marginTop: 22 }}>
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
          <p>{BRAND_NAME} is free. The other titles carry a seed price until the author files a final one.</p>
        </header>
        <div className="ls-grid ls-grid-3">
          {SHELF.slice(0, 6).map((book) => (
            <Frame key={book.slug} className="ls-book">
              <div className="ls-mini" data-wash={book.wash}>
                <CoverPlate />
                <span>{book.forSale ? "Cover to come" : "Free to open"}</span>
              </div>
              <p className="ls-office">{book.genre}</p>
              <h3>
                <Link href={`/books/${book.slug}`}>{book.title}</Link>
              </h3>
              <p>{book.author}</p>
              <p>{priceLabel(book)}</p>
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
            <Link className="ls-btn" href={BOOK_HREF}>
              Enter {BRAND_NAME}
            </Link>
            <Link className="ls-btn ls-btn-ghost" href="/modules">
              À la carte modules
            </Link>
          </div>
        </Frame>
      </section>
    </>
  );
}
