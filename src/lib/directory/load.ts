import authorsSample from "@/data/directory/authors-sample.json";

export interface DirectoryBook {
  id: string;
  title: string;
  genre: string;
  logline: string;
  coverUrl?: string;
  status: "published" | "arc" | "upcoming";
  link?: string;
}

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
  email: string;
  contactMethod: "email" | "form" | "swap";
  newsletterSize?: string;
  swapStatus: "open_for_swaps" | "by_request" | "booked";
  website?: string;
  books: DirectoryBook[];
  socials?: Record<string, string>;
}

export const DIRECTORY_GENRES = [
  "All",
  "Dark Fantasy",
  "Thriller",
  "Gothic Horror",
  "Sci-Fi",
  "Esoteric & Tarot",
  "Mystery & Lit",
] as const;

export type DirectoryGenre = (typeof DIRECTORY_GENRES)[number];

export async function loadAllDirectoryAuthors(): Promise<DirectoryAuthor[]> {
  return authorsSample as DirectoryAuthor[];
}

export async function getDirectoryAuthorBySlug(slug: string): Promise<DirectoryAuthor | null> {
  const all = await loadAllDirectoryAuthors();
  return all.find((a) => a.slug.toLowerCase() === slug.toLowerCase()) ?? null;
}

export async function filterDirectoryAuthors(filters: {
  genre?: string;
  swapStatus?: string;
  query?: string;
}): Promise<DirectoryAuthor[]> {
  const all = await loadAllDirectoryAuthors();
  const genre = filters.genre?.toLowerCase();
  const swap = filters.swapStatus?.toLowerCase();
  const q = filters.query?.trim().toLowerCase();

  return all.filter((author) => {
    if (genre && genre !== "all") {
      const hasGenre =
        author.primaryGenre.toLowerCase() === genre ||
        author.genres.some((g) => g.toLowerCase() === genre);
      if (!hasGenre) return false;
    }

    if (swap && swap !== "all") {
      if (author.swapStatus.toLowerCase() !== swap) return false;
    }

    if (q) {
      const matchesQ =
        author.penName.toLowerCase().includes(q) ||
        author.tagline.toLowerCase().includes(q) ||
        author.bio.toLowerCase().includes(q) ||
        author.location.toLowerCase().includes(q) ||
        author.genres.some((g) => g.toLowerCase().includes(q)) ||
        author.books.some(
          (b) =>
            b.title.toLowerCase().includes(q) ||
            b.logline.toLowerCase().includes(q)
        );
      if (!matchesQ) return false;
    }

    return true;
  });
}
