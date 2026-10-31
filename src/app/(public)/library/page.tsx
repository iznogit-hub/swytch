import type { Metadata } from "next";
import Link from "next/link";
import { GalleryPlate } from "@/components/comic/house-plates";
import { SagaWalk } from "@/components/comic/saga-walk";
import { BookBankClient } from "@/components/book-bank/book-bank-client";
import { BRAND_NAME, FLAGSHIP } from "@/config/storefront";
import { getLocale, t } from "@/lib/i18n";
import { searchPublicDomain, STARTER_PUBLIC_DOMAIN } from "@/lib/library/gutendex";
import { loadAllBookBankBooks, getEditorialPlaylists } from "@/lib/library/book-bank";
import { bookBankEnabled } from "@/lib/flags";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const isBookBank = bookBankEnabled();
  return {
    title: isBookBank ? "Free Book Bank" : "Library",
    description: isBookBank
      ? "Stream free public-domain classics across 5 curated shelves: Midnight Thrillers, Candlelit Mysteries, Gothic Horror, Dark Fantasy, and Occult."
      : "Saga IV, the shelf the gatekeepers could not name, then the free book and the public-domain wall.",
    alternates: { canonical: absoluteUrl("/library") },
  };
}

export default async function LibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const locale = await getLocale();
  const query = (await searchParams).q?.trim() ?? "";

  // When feature flag is ON: render the evolved Book Bank surface
  if (bookBankEnabled()) {
    const books = await loadAllBookBankBooks();
    const playlists = await getEditorialPlaylists();

    return (
      <>
        <SagaWalk
          sagaId="saga-4"
          lede="Saga IV. The manuscript the gatekeepers could not shelve. The library keeps a place for it, and for the first three founding authors."
        />
        <BookBankClient
          books={books}
          playlists={playlists}
          locale={locale}
          initialQuery={query}
        />
      </>
    );
  }

  // When feature flag is OFF: preserve original library layout exactly
  let results: { id: number; title: string; authors: string[] }[] = [];
  let offline = false;
  if (query.length >= 2) {
    try {
      results = await searchPublicDomain(query);
    } catch {
      offline = true;
    }
  }
  const shelf = results.length
    ? results
    : STARTER_PUBLIC_DOMAIN.map((book) => ({
        id: book.id,
        title: book.title,
        authors: [book.author],
      }));

  return (
    <>
      <SagaWalk
        sagaId="saga-4"
        lede="Saga IV. The manuscript the gatekeepers could not shelve. The library keeps a place for it, and for the first three founding authors."
      />
      <section className="cb-issue">
        <header className="cb-mast">
          <p className="cb-kicker">Library · After the rejections</p>
          <h2>{t(locale, "library.title")}</h2>
          <p className="cb-lede">{t(locale, "library.lede")}</p>
        </header>

        <h2>{t(locale, "library.magnets")}</h2>
        <div className="cb-plate-grid">
          <GalleryPlate
            plate={{
              file: "panel_49.jpg",
              title: BRAND_NAME,
              stamp: "FREE",
              kicker: "House title · continues in Saga VII",
              caption: `${FLAGSHIP.author}. ${FLAGSHIP.tagline} The EPUB and the PDF are free.`,
            }}
            href="/netherfiend"
          />
          <GalleryPlate
            plate={{
              file: "panel_26.jpg",
              title: "AJ Ghost",
              stamp: "SOON",
              kicker: "House title",
              caption: "A blurb has not been filed. The plate stays until the book is real.",
            }}
          />
        </div>

        <h2>{t(locale, "library.public")}</h2>
        <p className="cb-note">
          Imported from Gutendex. A work is shown only when that record says it is public domain. These are letters on the shelf, not new drawings.
        </p>
        <form className="ls-form" action="/library" method="get">
          <label>
            {t(locale, "library.search")}
            <input name="q" type="search" defaultValue={query} minLength={2} maxLength={80} />
          </label>
          <button className="ls-btn" type="submit">
            {t(locale, "library.searchButton")}
          </button>
        </form>
        {offline ? <p className="ls-alert">{t(locale, "library.offline")}</p> : null}
        {query && !offline && results.length === 0 ? (
          <p className="cb-note">{t(locale, "library.empty")}</p>
        ) : null}
        <div className="cb-note-stack">
          {shelf.map((book) => (
            <Link key={book.id} className="cb-caption" href={`/read/pd-${book.id}`}>
              <strong>{book.title}</strong>
              <br />
              {book.authors.join(", ") || "Author unnamed at the source"}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
