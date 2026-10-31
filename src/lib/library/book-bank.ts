import sampleBooks from "@/data/book-bank/book-bank-sample.json";

export interface BookBankBook {
  id: string;
  title: string;
  author: string;
  year: number;
  source: string;
  gutenberg_id: number;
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

export const BOOK_BANK_SHELVES = [
  "Midnight Thrillers",
  "Candlelit Mysteries",
  "Gothic Horror",
  "Dark Fantasy & Weird",
  "Occult & Supernatural",
] as const;

export type BookBankShelf = (typeof BOOK_BANK_SHELVES)[number];

export async function loadAllBookBankBooks(): Promise<BookBankBook[]> {
  return sampleBooks as BookBankBook[];
}

export async function getBookBankBookById(idOrGutenbergId: string | number): Promise<BookBankBook | null> {
  const books = await loadAllBookBankBooks();
  const searchStr = String(idOrGutenbergId).trim();
  const numId = Number(searchStr.replace(/^pg-/, ""));

  return (
    books.find(
      (b) =>
        b.id === searchStr ||
        b.id === `pg-${searchStr}` ||
        (!Number.isNaN(numId) && b.gutenberg_id === numId)
    ) ?? null
  );
}

export async function getBookBankBooksByShelf(shelf: string): Promise<BookBankBook[]> {
  const books = await loadAllBookBankBooks();
  return books.filter((b) => b.shelf.toLowerCase() === shelf.toLowerCase());
}

export interface EditorialPlaylist {
  id: string;
  title: string;
  kicker: string;
  lede: string;
  books: BookBankBook[];
}

export async function getEditorialPlaylists(): Promise<EditorialPlaylist[]> {
  const all = await loadAllBookBankBooks();

  const slowBurnGothic = all.filter(
    (b) =>
      b.pace === "slow-burn" ||
      b.mood.includes("gothic") ||
      b.mood.includes("dread") ||
      b.tropes.includes("vampire")
  );

  const briskDetective = all.filter(
    (b) =>
      b.tropes.includes("detective") ||
      b.tropes.includes("sherlock") ||
      b.tropes.includes("deduction") ||
      b.tropes.includes("poirot")
  );

  const cosmicDread = all.filter(
    (b) =>
      b.mood.includes("cosmic dread") ||
      b.tropes.includes("lovecraft") ||
      b.mood.includes("apocalyptic") ||
      b.mood.includes("body horror")
  );

  const audioEditions = all.filter((b) => Boolean(b.librivox_url));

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
      lede: "Listen directly or follow chapter recordings from LibriVox volunteers.",
      books: audioEditions,
    },
  ];
}

export async function getAllTasteTags() {
  const all = await loadAllBookBankBooks();
  const moods = Array.from(new Set(all.flatMap((b) => b.mood))).sort();
  const paces = Array.from(new Set(all.map((b) => b.pace))).sort();
  const tropes = Array.from(new Set(all.flatMap((b) => b.tropes))).sort();

  return { moods, paces, tropes };
}

export async function searchBookBank(
  query: string,
  filterTag?: string
): Promise<BookBankBook[]> {
  const all = await loadAllBookBankBooks();
  const q = query.trim().toLowerCase();
  const tag = filterTag?.trim().toLowerCase();

  return all.filter((book) => {
    if (tag) {
      const matchesTag =
        book.pace.toLowerCase() === tag ||
        book.mood.some((m) => m.toLowerCase() === tag) ||
        book.tropes.some((t) => t.toLowerCase() === tag) ||
        book.shelf.toLowerCase() === tag;
      if (!matchesTag) return false;
    }

    if (q) {
      const matchesQ =
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.shelf.toLowerCase().includes(q) ||
        book.tropes.some((t) => t.toLowerCase().includes(q)) ||
        book.mood.some((m) => m.toLowerCase().includes(q));
      if (!matchesQ) return false;
    }

    return true;
  });
}
