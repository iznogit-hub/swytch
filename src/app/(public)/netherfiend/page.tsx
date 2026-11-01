import type { Metadata } from "next";
import Link from "next/link";
import { BookDownloads } from "@/components/storefront/book-downloads";
import { BOOK_HREF, BRAND_NAME, FLAGSHIP, HOUSE_NAME } from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: `${BRAND_NAME}, a free book by Izno · loyalties.space` },
  description: `${BRAND_NAME} by Izno. ${FLAGSHIP.logline}`,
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

export default function NetherfiendBookPage() {
  return (
    <article className="st-page">
      <nav className="st-back" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/sagas">Series</Link>
      </nav>
      <header>
        <p className="st-kicker">Free book · {FLAGSHIP.author}</p>
        <img className="st-hero" src="/stories/gallery/panel_49.jpg" alt="" />
        <h1>{FLAGSHIP.title}</h1>
        <p className="st-lede">{FLAGSHIP.subtitle}</p>
        <p>{FLAGSHIP.logline}</p>
        <p className="st-note">{FLAGSHIP.status}</p>
        <p className="st-note">The EPUB and the PDF are free. No email is required.</p>
      </header>
      <BookDownloads />
      <form id="opt-in" className="st-card ls-form" action="/api/nazarick/book-opt-in" method="post">
        <p className="st-kicker">Ask for letters</p>
        <h2>Leave a name for the free book.</h2>
        <label className="ls-hp">
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
        <label>
          Name
          <input name="name" type="text" required maxLength={120} autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required maxLength={200} autoComplete="email" />
        </label>
        <input type="hidden" name="src" value="netherfiend" />
        <button className="ls-btn" type="submit">
          Send
        </button>
      </form>
      <div className="st-grid">
        {FLAGSHIP.blurb.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="st-card">
            {paragraph}
          </p>
        ))}
      </div>
      <p className="st-note">
        {HOUSE_NAME} keeps this book free, and a launch desk for authors who want the same house.
      </p>
      <div className="st-actions">
        <Link className="st-btn" href="/modules">
          Author modules
        </Link>
        <Link className="st-btn st-btn-ghost" href="/letters">
          Letters
        </Link>
        <Link className="st-btn st-btn-ghost" href="/library">
          Library
        </Link>
        <Link className="st-btn st-btn-ghost" href="/sagas">
          Series
        </Link>
      </div>
    </article>
  );
}
