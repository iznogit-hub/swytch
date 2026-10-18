import type { Metadata } from "next";
import Link from "next/link";
import { CoverPlate, ServantFigure, SovereignFigure } from "@/components/storefront/art";
import { Frame, Rule } from "@/components/storefront/shell";
import {
  BOOK_HREF,
  BRAND_NAME,
  FLAGSHIP,
  HOUSE_NAME,
  PRESENTED_BY,
  SHINING_TAROT_NAME,
  SHINING_TAROT_URL,
} from "@/config/storefront";

export const metadata: Metadata = {
  title: { absolute: `${BRAND_NAME}, a free book by Izno · loyalties.space` },
  description: `${BRAND_NAME} by Izno. ${FLAGSHIP.subtitle}. ${FLAGSHIP.logline}`,
  alternates: { canonical: `https://loyalties.space${BOOK_HREF}` },
  openGraph: {
    title: `${BRAND_NAME} by Izno`,
    description: FLAGSHIP.logline,
    url: `https://loyalties.space${BOOK_HREF}`,
    siteName: "loyalties.space",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${BRAND_NAME} by Izno`,
    description: FLAGSHIP.tagline,
  },
};

type Search = Record<string, string | string[] | undefined>;

function one(params: Search, key: string): string {
  const value = params[key];
  const raw = Array.isArray(value) ? value[0] : value ?? "";
  return raw.replace(/[\u0000-\u001F\u007F]/g, "").slice(0, 80);
}

export default async function NetherfiendBookPage({ searchParams }: { searchParams: Promise<Search> }) {
  const params = await searchParams;
  const received = one(params, "received") === "1";
  const error = one(params, "error") === "1";
  const hidden = {
    src: one(params, "src"),
    utm_source: one(params, "utm_source"),
    utm_medium: one(params, "utm_medium"),
    utm_campaign: one(params, "utm_campaign"),
  };

  return (
    <>
      <section className="ls-wrap ls-hero">
        <div>
          <p className="ls-kicker">A free book · {FLAGSHIP.author}</p>
          <h1>{FLAGSHIP.title}</h1>
          <p className="ls-lede">{FLAGSHIP.subtitle}</p>
          <p>Set in {FLAGSHIP.world}.</p>
          <p className="ls-lede">{FLAGSHIP.logline}</p>
          <ul className="ls-genres">
            {FLAGSHIP.genres.map((genre) => (
              <li key={genre}>{genre}</li>
            ))}
          </ul>
          <p className="ls-notice">{FLAGSHIP.status}</p>
          <p>{FLAGSHIP.tagline}</p>
          <div className="ls-actions">
            <a className="ls-btn" href="#opt-in">
              Request the free reader edition
            </a>
            <Link className="ls-btn ls-btn-ghost" href="/services">
              The house&apos;s services
            </Link>
          </div>
        </div>
        <Frame>
          <div className="ls-cover">
            <CoverPlate />
            <p className="ls-cover-note">{FLAGSHIP.coverNote}</p>
            <p className="ls-display" style={{ fontSize: "1.7rem" }}>
              {FLAGSHIP.title}
            </p>
            <p>by {FLAGSHIP.author}</p>
            <p>{FLAGSHIP.taglineAlt}</p>
          </div>
        </Frame>
      </section>

      <Rule />

      <section className="ls-wrap ls-section" aria-labelledby="blurb-title">
        <header>
          <p className="ls-kicker">The book</p>
          <h2 id="blurb-title">{FLAGSHIP.closing}</h2>
        </header>
        <div className="ls-grid">
          {FLAGSHIP.blurb.map((paragraph) => (
            <p key={paragraph} className="ls-lede">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="ls-wrap ls-section" aria-labelledby="setting-title">
        <header>
          <p className="ls-kicker">The world</p>
          <h2 id="setting-title">Four Houses, and the tomb apart from them.</h2>
        </header>
        <p className="ls-lede">{FLAGSHIP.setting}</p>
        <div className="ls-grid ls-grid-2">
          <Frame>
            <p className="ls-kicker">Who carries the glass</p>
            {FLAGSHIP.characters.map((person) => (
              <p key={person.name}>
                <strong>{person.name}.</strong> {person.note}
              </p>
            ))}
          </Frame>
          <Frame>
            <p className="ls-kicker">Who looked away</p>
            {FLAGSHIP.antagonists.map((person) => (
              <p key={person.name}>
                <strong>{person.name}.</strong> {person.note}
              </p>
            ))}
          </Frame>
        </div>
      </section>

      <section className="ls-wrap ls-section" aria-labelledby="standard-title">
        <header>
          <p className="ls-kicker">The standard</p>
          <h2 id="standard-title">Two figures keep this tomb.</h2>
        </header>
        <div className="ls-mascots">
          <SovereignFigure />
          <ServantFigure />
        </div>
      </section>

      <section className="ls-wrap ls-section" id="opt-in" aria-labelledby="opt-in-title">
        <Frame>
          <p className="ls-kicker">The gate</p>
          <h2 id="opt-in-title">Ask for the free reader edition.</h2>
          <p className="ls-lede">
            Leave a name and the post where a letter may go. The list is for readers of {BRAND_NAME}. A confirmation
            comes before any letter, once the desk is sealed. The book is coming soon. Chapters 1 to 4 are drafted.
          </p>
          {received ? (
            <p className="ls-alert" role="status">
              The gate has your courtesy. This desk does not yet write to the list, so nothing was kept and no letter
              will arrive. When the seal is set, the same form will ask MailerLite to confirm you first.
            </p>
          ) : (
            <form className="ls-form" action="/api/nazarick/book-opt-in" method="post">
              {error ? (
                <p className="ls-alert" role="alert">
                  The name or the email could not be read. Please set both, and use an email with a domain.
                </p>
              ) : null}
              <label>
                Name
                <input name="name" type="text" autoComplete="name" required maxLength={120} />
              </label>
              <label>
                Email
                <input name="email" type="email" autoComplete="email" inputMode="email" required maxLength={200} />
              </label>
              <label className="ls-hp">
                Company
                <input name="company" type="text" tabIndex={-1} autoComplete="off" />
              </label>
              <input type="hidden" name="src" value={hidden.src} />
              <input type="hidden" name="utm_source" value={hidden.utm_source} />
              <input type="hidden" name="utm_medium" value={hidden.utm_medium} />
              <input type="hidden" name="utm_campaign" value={hidden.utm_campaign} />
              <button className="ls-btn" type="submit">
                Request the book
              </button>
              <p>Submitting does not yet save your address. The mailing desk is still being sealed.</p>
            </form>
          )}
        </Frame>
      </section>

      <section className="ls-wrap ls-section" aria-labelledby="tarot-title">
        <Frame>
          <p className="ls-kicker">A courtesy</p>
          <h2 id="tarot-title">The cards have another hall.</h2>
          <p className="ls-lede">
            {BRAND_NAME} is a tarot-world. {SHINING_TAROT_NAME} is a separate house for readings, not a chapter of this
            book. The passage is held here until the house confirms the public address.
          </p>
          <div className="ls-actions">
            <a className="ls-btn ls-btn-ghost" href={SHINING_TAROT_URL}>
              Visit {SHINING_TAROT_NAME}
            </a>
          </div>
        </Frame>
      </section>

      <section className="ls-wrap ls-section" aria-labelledby="house-title">
        <header>
          <p className="ls-kicker">For authors</p>
          <h2 id="house-title">If you keep a book of your own.</h2>
          <p className="ls-lede">
            {HOUSE_NAME}, presented by {PRESENTED_BY}, tends the pipeline around a launch: MailerLite letters, BookFunnel
            delivery, Kindle, a Telegram hall, ARC teams, and the campaign itself.
          </p>
        </header>
        <div className="ls-actions">
          <Link className="ls-btn" href="/services">
            See the services
          </Link>
          <Link className="ls-btn ls-btn-ghost" href={`${BOOK_HREF}/authors/apply`}>
            Book a strategy call
          </Link>
        </div>
      </section>
    </>
  );
}
