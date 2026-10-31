import houseAuthors from "@/data/directory/authors-sample.json";
import flatDirectory from "@/data/directory/directory.json";
import { separateByPenName } from "@/lib/pen-names";
import {
  DIRECTORY_CATEGORIES,
  DIRECTORY_GENRE_FAMILIES,
  categoryLabel,
  cleanGenreLabel,
  matchesDirectoryQuery,
  scrubPublic,
  type DirectoryAuthor,
  type DirectoryBook,
  type DirectoryCategoryId,
  type DirectoryPage,
  type DirectorySwapStatus,
} from "@/lib/directory/types";

export type {
  DirectoryAuthor,
  DirectoryBook,
  DirectoryCategoryId,
  DirectoryPage,
  DirectorySwapStatus,
} from "@/lib/directory/types";
export {
  DIRECTORY_CATEGORIES,
  DIRECTORY_GENRE_FAMILIES,
  categoryLabel,
  cleanGenreLabel,
  matchesGenreFamily,
  scrubPublic,
} from "@/lib/directory/types";

interface FlatRow {
  id: string;
  name: string;
  category: DirectoryAuthor["category"];
  genres: string[];
  country: string;
  website: string | null;
  contact_form_url: string | null;
  social_links: string[];
  source_festival: string | null;
  source_link: string | null;
}

interface HouseRow {
  id: string;
  penName: string;
  slug: string;
  tagline: string;
  bio: string;
  location: string;
  avatarUrl?: string;
  primaryGenre: string;
  genres: string[];
  email?: string;
  contactMethod?: string;
  newsletterSize?: string;
  swapStatus?: DirectorySwapStatus;
  website?: string;
  books?: DirectoryBook[];
  socials?: Record<string, string>;
}

const KNOWN_CATEGORIES = new Set(
  DIRECTORY_CATEGORIES.map((row) => row.id).filter((id) => id !== "all")
);

function httpUrl(value: string | null | undefined): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!/^https?:\/\//i.test(trimmed)) return undefined;
  if (trimmed.includes("@") && !trimmed.includes("://")) return undefined;
  return trimmed;
}

function socialRecord(links: string[] | undefined): Record<string, string> | undefined {
  const urls = (links ?? []).map((link) => httpUrl(link)).filter((link): link is string => Boolean(link)).slice(0, 4);
  if (urls.length === 0) return undefined;
  return Object.fromEntries(urls.map((url, index) => [`link${index + 1}`, url]));
}

function normName(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function adaptHouse(row: HouseRow): DirectoryAuthor {
  const genres = (row.genres ?? []).map((genre) => cleanGenreLabel(genre) || genre).filter(Boolean);
  const swap = row.swapStatus === "open_for_swaps" || row.swapStatus === "by_request" || row.swapStatus === "booked"
    ? row.swapStatus
    : "by_request";
  return {
    id: row.id,
    penName: scrubPublic(row.penName),
    slug: row.slug,
    tagline: scrubPublic(row.tagline),
    bio: scrubPublic(row.bio),
    location: scrubPublic(row.location || "Unlisted"),
    avatarUrl: row.avatarUrl,
    primaryGenre: genres[0] || row.primaryGenre || "Unlisted",
    genres: genres.length ? genres : [row.primaryGenre].filter(Boolean),
    category: "author",
    contactMethod: httpUrl(row.website) ? "website" : "listed",
    website: httpUrl(row.website),
    swapStatus: swap,
    newsletterSize: row.newsletterSize ? scrubPublic(row.newsletterSize) : undefined,
    books: (row.books ?? []).map((book) => ({
      ...book,
      title: scrubPublic(book.title),
      logline: scrubPublic(book.logline),
      genre: scrubPublic(book.genre),
    })),
    socials: row.socials,
    house: true,
  };
}

function adaptFlat(row: FlatRow): DirectoryAuthor | null {
  if (!KNOWN_CATEGORIES.has(row.category)) return null;
  const name = scrubPublic(row.name || "");
  if (!name) return null;
  const genres = (row.genres ?? []).map(cleanGenreLabel).filter((genre): genre is string => Boolean(genre));
  const primary = genres[0] || "Unlisted";
  const website = httpUrl(row.website) || httpUrl(row.source_link);
  const form = httpUrl(row.contact_form_url);
  const festival = row.source_festival ? scrubPublic(row.source_festival) : "";
  const bioParts = [
    genres.length ? genres.slice(0, 4).join(", ") : "",
    row.country ? scrubPublic(row.country) : "",
    festival ? `Listed alongside ${festival}.` : "",
  ].filter(Boolean);

  return {
    id: row.id,
    penName: name,
    slug: row.id,
    tagline: `${categoryLabel(row.category)}${primary !== "Unlisted" ? ` · ${primary}` : ""}`,
    bio: bioParts.join(" · ") || "Public directory listing.",
    location: scrubPublic(row.country || "") || "Location unlisted",
    primaryGenre: primary,
    genres,
    category: row.category,
    contactMethod: form ? "form" : website ? "website" : "listed",
    contactFormUrl: form,
    website,
    swapStatus: "listed",
    books: [],
    socials: socialRecord(row.social_links),
    house: false,
    sourceFestival: festival || undefined,
  };
}

let catalogCache: DirectoryAuthor[] | null = null;

function buildCatalog(): DirectoryAuthor[] {
  const houses = (houseAuthors as HouseRow[]).map(adaptHouse);
  const houseSlugs = new Set(houses.map((row) => row.slug.toLowerCase()));
  const houseNames = new Set(houses.map((row) => normName(row.penName)));
  const flat = (flatDirectory as FlatRow[])
    .map(adaptFlat)
    .filter((row): row is DirectoryAuthor => Boolean(row))
    .filter((row) => !houseSlugs.has(row.slug.toLowerCase()) && !houseNames.has(normName(row.penName)));
  return [...houses, ...flat];
}

export async function loadAllDirectoryAuthors(): Promise<DirectoryAuthor[]> {
  if (!catalogCache) catalogCache = buildCatalog();
  return catalogCache;
}

/** Hand-made house profiles only. The linker desk does not need the full public catalog. */
export async function loadHouseDirectoryAuthors(): Promise<DirectoryAuthor[]> {
  const all = await loadAllDirectoryAuthors();
  return all.filter((row) => row.house);
}

export async function getDirectoryAuthorBySlug(slug: string): Promise<DirectoryAuthor | null> {
  const all = await loadAllDirectoryAuthors();
  return all.find((row) => row.slug.toLowerCase() === slug.toLowerCase()) ?? null;
}

export async function queryDirectory(filters: {
  category?: string;
  genre?: string;
  q?: string;
  page?: number;
  pageSize?: number;
}): Promise<DirectoryPage> {
  const all = separateByPenName(await loadAllDirectoryAuthors(), filters.q);
  const pageSize = Math.min(48, Math.max(12, filters.pageSize ?? 24));
  const categories = DIRECTORY_CATEGORIES.filter((row) => row.id !== "all").map((row) => ({
    id: row.id,
    label: row.label,
    count: all.filter((entry) => entry.category === row.id).length,
  }));

  const afterCategory = all.filter((entry) => matchesDirectoryQuery(entry, { category: filters.category, q: filters.q }));
  const genres = DIRECTORY_GENRE_FAMILIES.filter((row) => row.id !== "all").map((row) => ({
    id: row.id,
    label: row.label,
    count: afterCategory.filter((entry) => matchesDirectoryQuery(entry, { genre: row.id })).length,
  }));

  const matched = afterCategory.filter((entry) => matchesDirectoryQuery(entry, { genre: filters.genre }));
  const pageCount = Math.max(1, Math.ceil(matched.length / pageSize));
  const page = Math.min(pageCount, Math.max(1, filters.page ?? 1));
  const start = (page - 1) * pageSize;

  return {
    entries: matched.slice(start, start + pageSize),
    total: matched.length,
    page,
    pageSize,
    pageCount,
    categories,
    genres: genres.filter((row) => row.count > 0),
    catalogTotal: all.length,
  };
}

export async function filterDirectoryAuthors(filters: {
  genre?: string;
  swapStatus?: string;
  query?: string;
  category?: string;
}): Promise<DirectoryAuthor[]> {
  const all = separateByPenName(await loadAllDirectoryAuthors(), filters.query);
  const swap = filters.swapStatus?.trim().toLowerCase();
  return all.filter((entry) => {
    if (!matchesDirectoryQuery(entry, { category: filters.category, genre: filters.genre, q: filters.query })) {
      return false;
    }
    if (swap && swap !== "all" && entry.swapStatus !== swap) return false;
    return true;
  });
}
