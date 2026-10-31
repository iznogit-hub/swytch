import bookBank from "@/data/book-bank/book-bank.json";
import audioBank from "@/data/book-bank/audio-bank.json";
import {
  orderedShelves,
  type BookAudioSummary,
  type BookBankBook,
  type EditorialPlaylist,
} from "@/lib/library/types";

export type { BookAudioSummary, BookBankBook, EditorialPlaylist } from "@/lib/library/types";
export { BOOK_BANK_SHELF_ORDER, orderedShelves } from "@/lib/library/types";

interface RawBook {
  id: string;
  title: string;
  author: string;
  year: number | null;
  source: string;
  gutenberg_id: number | null;
  cover_url: string;
  epub_url: string;
  read_url: string;
  text_url: string;
  librivox_url: string | null;
  shelf: string;
  mood: string[];
  pace: string;
  tropes: string[];
  licence: string;
  languages: string[];
}

interface RawAudio {
  id: string;
  title: string;
  author: string;
  librivox_url: string;
  librivox_id: string;
  language: string;
  totaltime: string;
  totaltimesecs: number;
  zip_url: string;
  source: string;
}

const rawBooks = bookBank as RawBook[];
const rawAudio = audioBank as RawAudio[];

const audioById = new Map<string, RawAudio>(rawAudio.map((row) => [row.id, row]));

function toSummary(row: RawAudio | undefined, librivox: string | null): BookAudioSummary | null {
  if (!row && !librivox) return null;
  return {
    totaltime: row?.totaltime || "",
    totaltimesecs: row?.totaltimesecs || 0,
    librivox_url: row?.librivox_url || librivox || "",
    language: row?.language || "",
  };
}

function toBook(row: RawBook): BookBankBook {
  const audio = audioById.get(row.id);
  const librivox = audio?.librivox_url || row.librivox_url || null;
  return {
    ...row,
    year: row.year ?? null,
    gutenberg_id: row.gutenberg_id ?? null,
    text_url: row.text_url || "",
    librivox_url: librivox,
    audio: toSummary(audio, librivox),
  };
}

let cache: BookBankBook[] | null = null;

export async function loadAllBookBankBooks(): Promise<BookBankBook[]> {
  if (!cache) cache = rawBooks.map(toBook);
  return cache;
}

export async function getBookAudio(id: string): Promise<RawAudio | null> {
  return audioById.get(id) ?? null;
}

export async function getBookBankBookById(idOrGutenbergId: string | number): Promise<BookBankBook | null> {
  const books = await loadAllBookBankBooks();
  const searchStr = String(idOrGutenbergId).trim();
  const numId = Number(searchStr.replace(/^pg-/, ""));

  return (
    books.find(
      (book) =>
        book.id === searchStr ||
        book.id === `pg-${searchStr}` ||
        (book.gutenberg_id != null && !Number.isNaN(numId) && book.gutenberg_id === numId)
    ) ?? null
  );
}

export async function getBookBankBooksByShelf(shelf: string): Promise<BookBankBook[]> {
  const books = await loadAllBookBankBooks();
  return books.filter((book) => book.shelf.toLowerCase() === shelf.toLowerCase());
}

export async function bookBankShelfNames(): Promise<string[]> {
  const books = await loadAllBookBankBooks();
  return orderedShelves(books.map((book) => book.shelf));
}

/** Drop source-file URLs the shelf cards do not render. */
export function toShelfCard(book: BookBankBook): BookBankBook {
  return {
    ...book,
    epub_url: "",
    read_url: "",
    text_url: "",
    source: "",
    mood: book.mood.slice(0, 3),
    tropes: book.tropes.slice(0, 4),
    languages: book.languages.slice(0, 2),
  };
}

export async function getEditorialPlaylists(): Promise<EditorialPlaylist[]> {
  const all = await loadAllBookBankBooks();

  const slowBurnGothic = all.filter(
    (book) =>
      book.pace === "slow-burn" ||
      book.mood.includes("gothic") ||
      book.mood.includes("dread") ||
      book.tropes.includes("vampire")
  );

  const briskDetective = all.filter(
    (book) =>
      book.tropes.includes("detective") ||
      book.tropes.includes("sherlock") ||
      book.tropes.includes("deduction") ||
      book.tropes.includes("poirot")
  );

  const cosmicDread = all.filter(
    (book) =>
      book.mood.includes("cosmic dread") ||
      book.tropes.includes("lovecraft") ||
      book.mood.includes("apocalyptic") ||
      book.mood.includes("body horror")
  );

  const audioEditions = all.filter((book) => Boolean(book.audio || book.librivox_url));

  return [
    {
      id: "brisk-detective",
      title: "Brisk Deduction & Foggy Cases",
      kicker: "Curated Playlist · Case files",
      lede: "Sherlock, Poirot, and Wilkie Collins in rapid-fire public domain mysteries.",
      books: briskDetective,
    },
    {
      id: "slow-burn-gothic",
      title: "Slow-Burn Gothic & Atmospheric Dread",
      kicker: "Curated Playlist · Shadows",
      lede: "Moors, crumbling manors, epistolary vampires, and puritan curses.",
      books: slowBurnGothic,
    },
    {
      id: "cosmic-dread",
      title: "Cosmic Dread & Scientific Abominations",
      kicker: "Curated Playlist · The Weird",
      lede: "Lovecraftian mythos, Wellsian invasions, and mad experiments in isolation.",
      books: cosmicDread,
    },
    {
      id: "librivox-listen",
      title: "Full LibriVox Audiobooks Available",
      kicker: "Curated Playlist · Free Audio",
      lede: "Listen in the reading room, or open the LibriVox catalog.",
      books: audioEditions,
    },
  ];
}

export async function getAllTasteTags() {
  const all = await loadAllBookBankBooks();
  const moods = Array.from(new Set(all.flatMap((book) => book.mood))).sort();
  const paces = Array.from(new Set(all.map((book) => book.pace))).sort();
  const tropes = Array.from(new Set(all.flatMap((book) => book.tropes))).sort();
  return { moods, paces, tropes };
}

export async function searchBookBank(query: string, filterTag?: string): Promise<BookBankBook[]> {
  const all = await loadAllBookBankBooks();
  const q = query.trim().toLowerCase();
  const tag = filterTag?.trim().toLowerCase();

  return all.filter((book) => {
    if (tag) {
      const matchesTag =
        book.pace.toLowerCase() === tag ||
        book.mood.some((mood) => mood.toLowerCase() === tag) ||
        book.tropes.some((trope) => trope.toLowerCase() === tag) ||
        book.shelf.toLowerCase() === tag;
      if (!matchesTag) return false;
    }

    if (q) {
      const matchesQ =
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.shelf.toLowerCase().includes(q) ||
        book.tropes.some((trope) => trope.toLowerCase().includes(q)) ||
        book.mood.some((mood) => mood.toLowerCase().includes(q));
      if (!matchesQ) return false;
    }

    return true;
  });
}
