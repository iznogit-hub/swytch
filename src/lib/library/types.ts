/** Shelf order for the house. Extra shelves in the bank are appended after these. */
export const BOOK_BANK_SHELF_ORDER = [
  "Midnight Thrillers",
  "Candlelit Mysteries",
  "Gothic Horror",
  "Dark Fantasy & Weird",
  "Occult & Supernatural",
  "Bharat Shelf",
  "Myth & Epic",
  "Mystic & Esoteric",
  "High Adventure",
  "Darogar Daftar (Bengali Crime)",
  "Tilism & Ayyari",
  "Dastan & Djinn",
  "Standard Ebooks Picks",
] as const;

export interface BookAudioSummary {
  totaltime: string;
  totaltimesecs: number;
  librivox_url: string;
  language: string;
}

export interface BookBankBook {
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
  audio: BookAudioSummary | null;
}

export interface EditorialPlaylist {
  id: string;
  title: string;
  kicker: string;
  lede: string;
  books: BookBankBook[];
}

export function orderedShelves(names: Iterable<string>): string[] {
  const present = new Set(names);
  const ordered: string[] = BOOK_BANK_SHELF_ORDER.filter((name) => present.has(name));
  for (const name of present) {
    if (!ordered.includes(name)) ordered.push(name);
  }
  return ordered;
}
