import Link from "next/link";
import { CoverPlate } from "@/components/storefront/art";
import { Frame } from "@/components/storefront/shell";
import { BOOK_PRICE_NOTICE, priceLabel, SHELF } from "@/config/bookstore";

function genreId(genre: string): string {
  return `genre-${genre.toLowerCase().replace(/[^a-z]+/g, "-")}`;
}

export function Shelf({ kicker, title, lede }: { kicker: string; title: string; lede: string }) {
  const genres = [...new Set(SHELF.map((book) => book.genre))];
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="ls-lede">{lede}</p>
      </header>
      <nav className="ls-genre-jump" aria-label="Genres">
        {genres.map((genre) => (
          <a key={genre} href={`#${genreId(genre)}`}>
            {genre}
          </a>
        ))}
      </nav>
      {genres.map((genre) => (
        <div key={genre} id={genreId(genre)} style={{ marginTop: 28 }}>
          <h2>{genre}</h2>
          <div className="ls-grid ls-grid-3">
            {SHELF.filter((book) => book.genre === genre).map((book) => (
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
                <p>{book.forSale ? <span className="ls-mark">Seed price</span> : null} {priceLabel(book)}</p>
              </Frame>
            ))}
          </div>
        </div>
      ))}
      <p className="ls-notice">These covers and blurbs are placeholders. A title marked “Cover to come” or “Author to be named” is not a finished listing.</p>
      <p className="ls-note">{BOOK_PRICE_NOTICE}</p>
    </section>
  );
}
