import type { Metadata } from "next";
import Link from "next/link";
import { Stamp } from "@/components/comic/pieces";
import { SagaWalk } from "@/components/comic/saga-walk";
import { BookDownloads } from "@/components/storefront/book-downloads";
import { BOOK_HREF, BRAND_NAME, FLAGSHIP, HOUSE_NAME } from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";
import { festivalsEnabled, bookBankEnabled, directoryEnabled, linkerEnabled } from "@/lib/flags";

export const metadata: Metadata = {
  title: { absolute: `${BRAND_NAME}, a free book by Izno · loyalties.space` },
  description: `${BRAND_NAME} by Izno. Saga VII, the covenant. ${FLAGSHIP.logline}`,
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
    <>
      <div className="cb-issue">
        <header className="cb-mast">
          <p className="cb-kicker">A free book · {FLAGSHIP.author}</p>
          <h1>{FLAGSHIP.title}</h1>
          <p className="cb-lede">{FLAGSHIP.subtitle}</p>
        </header>
        <article className="cb-panel cb-panel-splash">
          <Stamp tone="free">Free</Stamp>
          <p>{FLAGSHIP.logline}</p>
          <p className="cb-note">{FLAGSHIP.status}</p>
          <p className="cb-note">The EPUB and the PDF are free. No email is required.</p>
          <BookDownloads />
          <div className="cb-note-stack">
            {FLAGSHIP.blurb.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="cb-caption">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="cb-actions" style={{ flexWrap: "wrap", gap: 8 }}>
            <Link className="ls-btn ls-btn-ghost" href="/letters">
              Letters, Saga III
            </Link>
            <Link className="ls-btn ls-btn-ghost" href="/">
              📖 Comic, Saga I
            </Link>
            {festivalsEnabled() && (
              <Link className="ls-btn ls-btn-ghost" href="/festivals">
                🗺️ Festivals Map
              </Link>
            )}
            {bookBankEnabled() && (
              <Link className="ls-btn ls-btn-ghost" href="/library">
                📚 Book Bank
              </Link>
            )}
            {directoryEnabled() && (
              <Link className="ls-btn ls-btn-ghost" href="/directory">
                👥 Author Directory
              </Link>
            )}
            {linkerEnabled() && (
              <Link className="ls-btn ls-btn-ghost" href="/linker">
                ⚡ Linker AI
              </Link>
            )}
          </div>
        </article>
        <p className="cb-note">
          {HOUSE_NAME} keeps this book in the tomb, and a launch desk for the first three founding authors who want the same house.
        </p>
        <div className="cb-actions">
          <Link className="ls-btn" href="/seats">
            Founding seat, Saga II
          </Link>
        </div>
      </div>
      <SagaWalk
        sagaId="saga-7"
        lede="Saga VII. The covenant after the book: a hall, letters, and a house that does not expire with a retail week. Written toward the first three founding authors."
      />
    </>
  );
}
