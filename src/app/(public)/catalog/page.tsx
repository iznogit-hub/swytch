import type { Metadata } from "next";
import Link from "next/link";
import { CoverPlate } from "@/components/storefront/art";
import { Frame } from "@/components/storefront/shell";
import { CATALOG } from "@/config/storefront";

export const metadata: Metadata = {
  title: "Catalog",
  description: "A shelf of books across many genres. Most covers and blurbs are still to come.",
};

export default function CatalogPage() {
  const genres = [...new Set(CATALOG.map((book) => book.genre))];
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Catalog</p>
        <h1>The shelf.</h1>
        <p className="ls-lede">
          Fantasy, romance, thriller, and the rooms beside them. Only Nazarick is open. Every other cover and blurb is
          waiting on its author.
        </p>
      </header>
      <nav className="ls-genre-jump" aria-label="Genres">
        {genres.map((genre) => (
          <a key={genre} href={`#genre-${genre.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
            {genre}
          </a>
        ))}
      </nav>
      {genres.map((genre) => (
        <div key={genre} id={`genre-${genre.toLowerCase().replace(/[^a-z]+/g, "-")}`} style={{ marginTop: 28 }}>
          <h2>{genre}</h2>
          <div className="ls-grid ls-grid-3">
            {CATALOG.filter((book) => book.genre === genre).map((book) => (
              <Frame key={book.slug} className="ls-book">
                <div className="ls-mini" data-wash={book.wash}>
                  <CoverPlate />
                  <span>{book.href ? "Free to open" : "Cover to come"}</span>
                </div>
                <h3>{book.href ? <Link href={book.href}>{book.title}</Link> : book.title}</h3>
                <p>{book.author}</p>
                <p>{book.note}</p>
              </Frame>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
