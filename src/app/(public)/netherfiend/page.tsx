import type { Metadata } from "next";
import Link from "next/link";
import { CoverPlate, ServantFigure, SovereignFigure } from "@/components/storefront/art";
import { BookDownloads } from "@/components/storefront/book-downloads";
import { NetherfiendSubscribe } from "@/components/storefront/netherfiend-subscribe";
import { Frame, Rule } from "@/components/storefront/shell";
import { netherfiendListOpen } from "@/lib/nazarick/mailerlite";
import {
  BOOK_HREF,
  BRAND_NAME,
  FLAGSHIP,
  HOUSE_LINE,
  HOUSE_NAME,
} from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: `${BRAND_NAME}, a free book by Izno · loyalties.space` },
  description: `${BRAND_NAME} by Izno. ${FLAGSHIP.subtitle}. ${FLAGSHIP.logline}`,
  alternates: { canonical: absoluteUrl(BOOK_HREF) },
  openGraph: {
    title: `${BRAND_NAME} by Izno`,
    description: FLAGSHIP.logline,
    url: absoluteUrl(BOOK_HREF),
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
  const result = one(params, "result");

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
          <p>The EPUB and the PDF are free. No email is required.</p>
          <BookDownloads />
          <div className="ls-actions">
            <a className="ls-btn ls-btn-ghost" href="#letters">
              Ask for the letter
            </a>
            <Link className="ls-btn ls-btn-ghost" href="/read/netherfiend">
              Open the library read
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

      <section className="ls-wrap ls-section" aria-labelledby="letters">
        <Frame>
          <NetherfiendSubscribe open={netherfiendListOpen()} result={result} returnTo="book" />
        </Frame>
      </section>

      <section className="ls-wrap ls-section" aria-labelledby="house-title">
        <header>
          <p className="ls-kicker">For authors</p>
          <h2 id="house-title">If you keep a book of your own.</h2>
          <p className="ls-lede">
            {HOUSE_NAME}, {HOUSE_LINE}, tends the pipeline around a launch: MailerLite letters, BookFunnel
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
