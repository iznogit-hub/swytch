import type { Metadata } from "next";
import Link from "next/link";
import { Ink } from "@/components/comic/ink";
import { Stamp } from "@/components/comic/pieces";
import { CoverPlate } from "@/components/storefront/art";
import { BRAND_NAME, FLAGSHIP } from "@/config/storefront";
import { getLocale, t } from "@/lib/i18n";
import { searchPublicDomain, STARTER_PUBLIC_DOMAIN } from "@/lib/library/gutendex";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Library",
  description: "A cover wall for Netherfiend and public-domain books.",
  alternates: { canonical: absoluteUrl("/library") },
};

export default async function LibraryPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const locale = await getLocale();
  const query = (await searchParams).q?.trim() ?? "";
  let results: { id: number; title: string; authors: string[] }[] = [];
  let offline = false;
  if (query.length >= 2) {
    try {
      results = await searchPublicDomain(query);
    } catch {
      offline = true;
    }
  }
  const shelf = results.length ? results : STARTER_PUBLIC_DOMAIN.map((book) => ({ id: book.id, title: book.title, authors: [book.author] }));

  return (
    <section className="cb-issue">
      <header className="cb-mast">
        <p className="cb-kicker">Library · Cover wall</p>
        <h1>{t(locale, "library.title")}</h1>
        <p className="cb-lede">{t(locale, "library.lede")}</p>
      </header>

      <h2>{t(locale, "library.magnets")}</h2>
      <div className="cb-wall">
        <article className="cb-book-card">
          <div className="ls-mini" data-wash="crimson">
            <CoverPlate />
          </div>
          <Stamp tone="free">Free</Stamp>
          <p className="cb-kicker">House title</p>
          <h3>{BRAND_NAME}</h3>
          <p>
            {FLAGSHIP.author}. {FLAGSHIP.tagline}
          </p>
          <div className="cb-actions">
            <Link className="ls-btn" href="/netherfiend">
              Open the issue
            </Link>
          </div>
        </article>
        <article className="cb-book-card">
          <div className="cb-panel-art">
            <Ink scene="book" label="A drawn cover for a title whose blurb has not been filed." />
          </div>
          <Stamp tone="soon">Coming soon</Stamp>
          <p className="cb-kicker">House title</p>
          <h3>AJ Ghost</h3>
          <p>A blurb has not been filed. This cover stays on the wall until the book is real.</p>
        </article>
      </div>

      <h2>{t(locale, "library.public")}</h2>
      <p className="cb-note">Imported from Gutendex. A work is shown only when that record says it is public domain.</p>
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
      {query && !offline && results.length === 0 ? <p className="cb-note">{t(locale, "library.empty")}</p> : null}
      <div className="cb-wall">
        {shelf.map((book) => (
          <Link key={book.id} className="cb-book-card" href={`/read/pd-${book.id}`}>
            <div className="cb-panel-art">
              <Ink scene="shelf" label={`Cover stand-in for ${book.title}`} />
            </div>
            <p className="cb-kicker">Public domain</p>
            <h3>{book.title}</h3>
            <p>{book.authors.join(", ") || "Author unnamed at the source"}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
