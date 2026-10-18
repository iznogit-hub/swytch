import type { Metadata } from "next";
import Link from "next/link";
import { CoverPlate, ServantFigure, SovereignFigure } from "@/components/storefront/art";
import { Frame, Rule, StorefrontShell } from "@/components/storefront/shell";
import { FLAGSHIP, HOUSE_NAME, PRESENTED_BY, SHINING_TAROT_NAME, SHINING_TAROT_URL } from "@/config/storefront";

export const metadata: Metadata = {
  title: { absolute: "Nazarick, a free book by Izno · loyalties.space" },
  description:
    "Nazarick by Izno is a free tarot-world novel of courts, campaigns, and suspense. Fantasy, RPG, and thriller.",
  alternates: { canonical: "https://loyalties.space/nazarick" },
  openGraph: {
    title: "Nazarick by Izno",
    description: "A free book. A tarot-world war of courts and campaigns.",
    url: "https://loyalties.space/nazarick",
    siteName: "loyalties.space",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Nazarick by Izno",
    description: "A free tarot-world novel of courts, campaigns, and suspense.",
  },
};

type Search = Record<string, string | string[] | undefined>;

function one(params: Search, key: string): string {
  const value = params[key];
  const raw = Array.isArray(value) ? value[0] : value ?? "";
  return raw.replace(/[\u0000-\u001F\u007F]/g, "").slice(0, 80);
}

export default async function NazarickBookPage({ searchParams }: { searchParams: Promise<Search> }) {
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
    <StorefrontShell>
      <>
      <section className="ls-wrap ls-hero">
        <div>
          <p className="ls-kicker">A free book · {FLAGSHIP.author}</p>
          <h1>{FLAGSHIP.title}</h1>
          <p className="ls-lede">{FLAGSHIP.summary}</p>
          <ul className="ls-genres">
            {FLAGSHIP.genres.map((genre) => (
              <li key={genre}>{genre}</li>
            ))}
          </ul>
          <div className="ls-actions">
            <a className="ls-btn" href="#opt-in">
              Request the book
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
          </div>
        </Frame>
      </section>

      <Rule />

      <section className="ls-wrap ls-section" aria-labelledby="pitch-title">
        <header>
          <p className="ls-kicker">The pitch</p>
          <h2 id="pitch-title">A war dealt in suits.</h2>
        </header>
        <div className="ls-grid">
          {FLAGSHIP.pitch.map((paragraph) => (
            <p key={paragraph} className="ls-lede">
              {paragraph}
            </p>
          ))}
        </div>
        <p className="ls-notice" style={{ marginTop: 18 }}>
          {FLAGSHIP.blurbNote}
        </p>
      </section>

      <section className="ls-wrap ls-section" aria-labelledby="standard-title">
        <header>
          <p className="ls-kicker">The standard</p>
          <h2 id="standard-title">Two figures keep this book.</h2>
          <p>Original marks of the house. Their names are held in one place, ready to be changed.</p>
        </header>
        <div className="ls-mascots">
          <SovereignFigure />
          <ServantFigure />
        </div>
      </section>

      <section className="ls-wrap ls-section" id="opt-in" aria-labelledby="opt-in-title">
        <Frame>
          <p className="ls-kicker">The gate</p>
          <h2 id="opt-in-title">Ask for the book.</h2>
          <p className="ls-lede">
            Leave a name and the post where a letter may go. The list is Nazarick Founding Authors. A confirmation comes
            before any letter, once the desk is sealed.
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
            Nazarick is a tarot-world. {SHINING_TAROT_NAME} is a separate house for readings, not a chapter of this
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
          <Link className="ls-btn ls-btn-ghost" href="/tiers">
            View the tiers
          </Link>
        </div>
      </section>
      </>
    </StorefrontShell>
  );
}
