import Link from "next/link";
import { BookShelfRail } from "@/components/book-bank/book-shelf-rail";
import { ContinueReading } from "@/components/book-bank/continue-reading";
import {
  BRAND_NAME,
  FLAGSHIP,
  FOUNDING_NOTE,
  HOUSE_LINE,
  PRICE_NOTICE,
  TIERS,
} from "@/config/storefront";
import { foundingSeats } from "@/lib/campaign/seats";
import { bookBankEnabled } from "@/lib/flags";
import { getEditorialPlaylists, loadAllBookBankBooks, toShelfCard } from "@/lib/library/book-bank";
import { orderedShelves, type BookBankBook } from "@/lib/library/types";
import { SAGAS } from "@/components/comic/saga-data";

function moodRails(books: BookBankBook[]) {
  const groups = new Map<string, BookBankBook[]>();
  for (const book of books) {
    const mood = book.mood[0];
    if (!mood) continue;
    const list = groups.get(mood) ?? [];
    if (list.length < 14) list.push(book);
    groups.set(mood, list);
  }
  return [...groups.entries()]
    .filter(([, list]) => list.length > 1)
    .sort((a, b) => b[1].length - a[1].length)
    .slice(0, 3);
}

export async function HomeStage() {
  const ledger = await foundingSeats();
  const enabled = bookBankEnabled();
  const books = enabled ? (await loadAllBookBankBooks()).map(toShelfCard) : [];
  const shelves = orderedShelves(books.map((book) => book.shelf));
  const made = shelves
    .map((name) => books.find((book) => book.shelf === name))
    .filter((book): book is BookBankBook => Boolean(book));
  const moods = moodRails(books);
  const playlists = enabled
    ? (await getEditorialPlaylists()).map((playlist) => ({
        ...playlist,
        books: playlist.books.slice(0, 14).map(toShelfCard),
      }))
    : [];

  return (
    <div className="st-page">
      <header className="st-page-head">
        <p className="st-kicker">Home</p>
        <h1>Your books, in one place.</h1>
        <p className="st-lede">{HOUSE_LINE}. The public shelves are free. A founding seat is the paid desk.</p>
      </header>

      <section className="st-plans st-plans-4" aria-label="Reader and seats">
        <article className="st-plan">
          <p className="st-kicker">Reader</p>
          <h2>Free</h2>
          <p className="st-note">The book bank and {BRAND_NAME} stay free. No seat is required to read.</p>
          <Link className="st-btn" href="/library">
            Open the library
          </Link>
        </article>
        {TIERS.map((tier) => (
          <article key={tier.id} className={tier.popular ? "st-plan is-popular" : "st-plan"}>
            <p className="st-kicker">{tier.popular ? "Most called for" : "Founding seat"}</p>
            <h2>{tier.name}</h2>
            <p className="st-price">
              ${tier.priceUsd.toLocaleString("en-US")} <span>{tier.cadence}</span>
            </p>
            <Link className="st-btn st-btn-ghost" href={`/seats#${tier.id}`}>
              See this seat
            </Link>
          </article>
        ))}
      </section>
      <p className="st-note">{PRICE_NOTICE}</p>
      <p className="st-note">
        {ledger
          ? `Ledger: ${ledger.taken} of ${ledger.limit} paid seats recorded. ${ledger.remaining} remain in the cohort of ${ledger.limit}.`
          : "Placeholder. The live seat count is shown only when the ledger can be read."}{" "}
        {FOUNDING_NOTE}
      </p>

      {books.length > 0 ? <ContinueReading books={books} /> : <p className="st-empty">The book bank is not on this desk right now.</p>}

      <BookShelfRail
        title="Made for this shelf"
        kicker="Mix"
        lede="One title from each public shelf. This is the shelf order, not a personal ranking."
        books={made}
      />

      {moods.map(([mood, list]) => (
        <BookShelfRail key={mood} title={mood} kicker="Mood mix" lede="Grouped from the mood already on each card." books={list} />
      ))}

      {playlists.map((playlist) => (
        <BookShelfRail key={playlist.id} title={playlist.title} kicker="Playlist" lede={playlist.lede} books={playlist.books} />
      ))}

      {shelves.slice(0, 3).map((name) => (
        <BookShelfRail
          key={name}
          title={name}
          kicker="Shelf"
          books={books.filter((book) => book.shelf === name).slice(0, 14)}
        />
      ))}

      <div className="st-rail-head">
        <div>
          <p className="st-kicker">Series</p>
          <h2>Featured series and the free book</h2>
        </div>
        <Link href="/sagas">All series</Link>
      </div>
      <div className="st-rail">
        {SAGAS.map((saga) => (
          <Link key={saga.id} href={`/sagas/${saga.id}`} className="st-series">
            <img className="st-series-img" src={`/stories/gallery/${saga.panels[0]?.filename ?? "panel_01.jpg"}`} alt="" />
            <span>{saga.number}</span>
            <strong>{saga.title}</strong>
            <em>{saga.subtitle}</em>
          </Link>
        ))}
        <Link href="/netherfiend" className="st-series">
          <img className="st-series-img" src="/stories/gallery/panel_56.jpg" alt="" />
          <span>Free book</span>
          <strong>{FLAGSHIP.title}</strong>
          <em>
            {FLAGSHIP.author} · {FLAGSHIP.subtitle}
          </em>
        </Link>
      </div>
      <p className="st-actions">
        <Link className="st-btn" href="/library">
          Browse every shelf
        </Link>
        <Link className="st-btn st-btn-ghost" href="/search">
          Search
        </Link>
      </p>
    </div>
  );
}
