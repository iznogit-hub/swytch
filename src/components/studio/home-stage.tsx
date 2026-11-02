import Link from "next/link";
import { BookShelfRail } from "@/components/book-bank/book-shelf-rail";
import { ContinueReading } from "@/components/book-bank/continue-reading";
import { FLAGSHIP, HOUSE_LINE } from "@/config/storefront";
import { bookBankEnabled } from "@/lib/flags";
import { getEditorialPlaylists, loadAllBookBankBooks, toShelfCard } from "@/lib/library/book-bank";
import { orderedShelves, type BookBankBook } from "@/lib/library/types";
import { SAGAS } from "@/components/comic/saga-data";

const NIGHTS = [
  ["Monday", "Thrillers", "panel_08.jpg"],
  ["Tuesday", "Dark fantasy", "panel_16.jpg"],
  ["Wednesday", "Debut", "panel_24.jpg"],
  ["Thursday", "Horror", "panel_32.jpg"],
  ["Friday", "Romance", "panel_40.jpg"],
  ["Saturday", "Worldbuilders", "panel_48.jpg"],
  ["Sunday", "Story circle", "panel_56.jpg"],
] as const;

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
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.05]">
          Your books, in one place.
        </h1>
        <p className="st-lede text-base sm:text-lg">{HOUSE_LINE}.</p>

        {/* Dual-System Cinema Comic Feature Callout - Dual-Realm Theme Harmonized */}
        <div className="mt-8 p-6 md:p-8 rounded-3xl apple-glass border border-white/60 dark:border-white/10 shadow-[0_8px_32px_rgba(15,23,42,0.06)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.6)] flex flex-wrap items-center justify-between gap-6 relative overflow-hidden">
          {/* Subtle Realm Ambient Aura inside card */}
          <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-sky-400/15 dark:bg-sky-400/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-amber-400/15 dark:bg-[#ff5500]/15 blur-3xl pointer-events-none" />

          <div className="max-w-xl relative z-10">
            <div className="flex items-center gap-2 mb-2.5">
              <span className="text-[10px] font-mono font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-400/30 dark:shadow-[0_0_10px_rgba(56,189,248,0.25)]">
                // SYS.DUAL_READER
              </span>
              <span className="text-[11px] font-mono font-semibold text-amber-600 dark:text-[#ff8800] tracking-wide">
                56 Interactive Panels + Clean Book Rails
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Experience the Sagas in Cinema Comic Mode
            </h2>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Read free books with character dialogue bubbles, dynamic sound effect bursts, or switch to clean editorial reading anytime.
            </p>
          </div>
          <div className="flex items-center gap-3 relative z-10">
            <Link
              href="/sagas?mode=comic"
              className="btn-ice px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2"
            >
              🎭 Launch Cinema Comic
            </Link>
            <Link
              href="/linker"
              className="btn-magma px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2"
            >
              ⚡ Linker Syndicates
            </Link>
          </div>
        </div>
      </header>

      <section id="premiere" className="st-premiere" aria-label="Premiere">
        <div className="st-rail-head">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">A new premiere every night.</h2>
          </div>
        </div>
        <p className="st-lede">The week is named. Tonight’s title is not published on this page yet.</p>
        <div className="st-film" tabIndex={0}>
          {NIGHTS.map(([day, shelf, file]) => (
            <figure key={day}>
              <img src={`/stories/gallery/${file}`} alt="" />
              <figcaption>
                <span>{day}</span>
                <strong>{shelf}</strong>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="st-note">Placeholder. This strip does not name a title for tonight. The library and the festival roster are the lists on file.</p>
      </section>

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
