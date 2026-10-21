import type { Metadata } from "next";
import Link from "next/link";
import { CoverPlate } from "@/components/storefront/art";
import { Frame } from "@/components/storefront/shell";
import { BRAND_NAME, FLAGSHIP } from "@/config/storefront";
import { getLocale, t } from "@/lib/i18n";
import { searchPublicDomain, STARTER_PUBLIC_DOMAIN } from "@/lib/library/gutendex";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Library",
  description: "Reader magnets, Netherfiend, and public-domain books.",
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

  return (
    <section className="ls-wrap ls-section">
      <header className="ls-rise">
        <p className="ls-kicker">Library</p>
        <h1>{t(locale, "library.title")}</h1>
        <p className="ls-lede">{t(locale, "library.lede")}</p>
      </header>

      <h2>{t(locale, "library.magnets")}</h2>
      <div className="ls-grid ls-grid-2">
        <Frame className="ls-book">
          <div className="ls-mini" data-wash="crimson">
            <CoverPlate />
            <span>Coming soon</span>
          </div>
          <p className="ls-office">House title</p>
          <h3>{BRAND_NAME}</h3>
          <p>{FLAGSHIP.tagline} Izno. A blurb is on the house page. The full manuscript is not on this shelf yet.</p>
          <div className="ls-actions">
            <Link className="ls-btn" href="/netherfiend/claim">
              Claim the free book
            </Link>
          </div>
        </Frame>
        <Frame className="ls-book">
          <div className="ls-mini" data-wash="gold">
            <CoverPlate />
            <span>Placeholder</span>
          </div>
          <p className="ls-office">Free book</p>
          <h3>AJ Ghost</h3>
          <p>A blurb has not been filed for this title. This card does not invent one. The claim is separate from the AJ Ghost newsletter.</p>
          <div className="ls-actions">
            <Link className="ls-btn" href="/netherfiend/claim/aj-ghost">
              Claim the AJ Ghost book
            </Link>
          </div>
        </Frame>
      </div>

      <h2>{t(locale, "library.originals")}</h2>
      <Frame>
        <p className="ls-mark">Coming soon</p>
        <h3>{FLAGSHIP.title}</h3>
        <p>
          {FLAGSHIP.author}. {FLAGSHIP.characters.map((person) => person.name).join(", ")}. {FLAGSHIP.tagline}
        </p>
        <div className="ls-actions">
          <Link className="ls-btn ls-btn-ghost" href="/read/netherfiend">
            Open the reading room
          </Link>
        </div>
      </Frame>

      <h2>{t(locale, "library.public")}</h2>
      <p className="ls-note">Imported from Gutendex. A work is shown only when that record says it is public domain.</p>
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
      {query && !offline && results.length === 0 ? <p className="ls-note">{t(locale, "library.empty")}</p> : null}
      <div className="ls-grid ls-grid-2">
        {(results.length ? results : STARTER_PUBLIC_DOMAIN.map((book) => ({ id: book.id, title: book.title, authors: [book.author] }))).map((book) => (
          <Frame key={book.id}>
            <p className="ls-office">Public domain</p>
            <h3>
              <Link href={`/read/pd-${book.id}`}>{book.title}</Link>
            </h3>
            <p>{book.authors.join(", ") || "Author unnamed at the source"}</p>
          </Frame>
        ))}
      </div>
    </section>
  );
}
