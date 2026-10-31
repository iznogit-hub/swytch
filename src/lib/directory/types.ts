export const DIRECTORY_CATEGORIES = [
  { id: "all", label: "All desks" },
  { id: "author", label: "Authors" },
  { id: "festival_organiser", label: "Festival organisers" },
  { id: "illustrator", label: "Illustrators" },
  { id: "publisher", label: "Publishers" },
  { id: "book_club", label: "Book clubs" },
  { id: "editor", label: "Editors" },
  { id: "bookshop", label: "Bookshops" },
  { id: "agent", label: "Agents" },
] as const;

export type DirectoryCategoryId = (typeof DIRECTORY_CATEGORIES)[number]["id"];

export const DIRECTORY_GENRE_FAMILIES = [
  { id: "all", label: "All genres", test: null },
  { id: "mystery", label: "Mystery & crime", test: /myster|crime|detective|noir|cozy|private eye|procedural|whodun/i },
  { id: "thriller", label: "Thriller", test: /thriller|suspense|espionage|spy\b/i },
  { id: "horror", label: "Horror & gothic", test: /horror|gothic/i },
  { id: "fantasy", label: "Fantasy", test: /fantasy|romantasy/i },
  { id: "scifi", label: "Science fiction", test: /sci-?fi|science fiction/i },
  { id: "romance", label: "Romance", test: /\bromance\b|romantic/i },
  { id: "ya", label: "Young adult", test: /young adult|\bya\b/i },
  { id: "children", label: "Children", test: /child|kids\b/i },
  { id: "comics", label: "Comics", test: /comic|manga|anime/i },
  { id: "occult", label: "Occult & tarot", test: /occult|tarot|esoteric|astrolog/i },
  { id: "literary", label: "Literary & general", test: /general lit|literary|trade\b/i },
  { id: "historical", label: "Historical", test: /historical/i },
] as const;

export type DirectoryGenreId = (typeof DIRECTORY_GENRE_FAMILIES)[number]["id"];

export interface DirectoryBook {
  id: string;
  title: string;
  genre: string;
  logline: string;
  coverUrl?: string;
  status: "published" | "arc" | "upcoming";
  link?: string;
}

export type DirectorySwapStatus = "open_for_swaps" | "by_request" | "booked" | "listed";

/** Public directory row. Email is not part of this shape. */
export interface DirectoryAuthor {
  id: string;
  penName: string;
  slug: string;
  tagline: string;
  bio: string;
  location: string;
  avatarUrl?: string;
  primaryGenre: string;
  genres: string[];
  category: Exclude<DirectoryCategoryId, "all">;
  contactMethod: "form" | "website" | "listed";
  contactFormUrl?: string;
  website?: string;
  swapStatus: DirectorySwapStatus;
  newsletterSize?: string;
  books: DirectoryBook[];
  socials?: Record<string, string>;
  house: boolean;
  sourceFestival?: string;
}

export interface DirectoryFacet {
  id: string;
  label: string;
  count: number;
}

export interface DirectoryPage {
  entries: DirectoryAuthor[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
  categories: DirectoryFacet[];
  genres: DirectoryFacet[];
  catalogTotal: number;
}

const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;

export function scrubPublic(value: string): string {
  return value.replace(EMAIL, "").replace(/\s{2,}/g, " ").trim();
}

export function categoryLabel(id: string): string {
  return DIRECTORY_CATEGORIES.find((row) => row.id === id)?.label ?? "Listing";
}

/** Drop scrape leftovers and keep the readable genre head. */
export function cleanGenreLabel(raw: string): string | null {
  const head = raw.split("(")[0].replace(/\s+/g, " ").trim().replace(/[),]+$/g, "").trim();
  if (!head || head.length < 2 || head.length > 80) return null;
  if (/not stated|unclear|member list|attendee/i.test(head)) return null;
  return head;
}

export function genreBlob(entry: Pick<DirectoryAuthor, "primaryGenre" | "genres">): string {
  return [entry.primaryGenre, ...entry.genres].join(" \n ");
}

export function matchesGenreFamily(entry: Pick<DirectoryAuthor, "primaryGenre" | "genres">, familyId: string): boolean {
  if (!familyId || familyId === "all") return true;
  const family = DIRECTORY_GENRE_FAMILIES.find((row) => row.id === familyId);
  if (!family || !family.test) return true;
  return family.test.test(genreBlob(entry));
}

export function matchesDirectoryQuery(
  entry: DirectoryAuthor,
  filters: { category?: string; genre?: string; q?: string }
): boolean {
  const category = filters.category?.trim().toLowerCase();
  if (category && category !== "all" && entry.category !== category) return false;
  if (filters.genre && !matchesGenreFamily(entry, filters.genre)) return false;

  const q = filters.q?.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    entry.penName,
    entry.tagline,
    entry.bio,
    entry.location,
    entry.primaryGenre,
    categoryLabel(entry.category),
    entry.sourceFestival || "",
    entry.website || "",
    ...entry.genres,
    ...entry.books.flatMap((book) => [book.title, book.logline, book.genre]),
  ]
    .join(" \n ")
    .toLowerCase();
  return haystack.includes(q);
}
