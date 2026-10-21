const GUTENDEX = "https://gutendex.com/books";

export interface PublicDomainBook {
  id: number;
  title: string;
  authors: string[];
  languages: string[];
  textUrl: string | null;
}

interface GutendexBook {
  id?: number;
  title?: string;
  copyright?: boolean | null;
  languages?: string[];
  authors?: { name?: string }[];
  formats?: Record<string, string>;
}

/** Gutendex uses copyright:false for public-domain works. Anything else is refused. */
export function isPublicDomainRecord(book: { copyright?: boolean | null }): boolean {
  return book.copyright === false;
}

export function plainTextUrl(formats: Record<string, string> | undefined): string | null {
  if (!formats) return null;
  for (const [key, url] of Object.entries(formats)) {
    if (!key.startsWith("text/plain")) continue;
    if (!allowedGutenbergUrl(url)) continue;
    return url;
  }
  return null;
}

export function allowedGutenbergUrl(value: string): boolean {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return false;
    const host = url.hostname.toLowerCase();
    return host === "gutenberg.org" || host.endsWith(".gutenberg.org");
  } catch {
    return false;
  }
}

function toBook(row: GutendexBook): PublicDomainBook | null {
  if (!row.id || !row.title || !isPublicDomainRecord(row)) return null;
  return {
    id: row.id,
    title: row.title,
    authors: (row.authors ?? []).map((author) => author.name).filter((name): name is string => Boolean(name)),
    languages: row.languages ?? [],
    textUrl: plainTextUrl(row.formats),
  };
}

export async function searchPublicDomain(query: string): Promise<PublicDomainBook[]> {
  const q = query.trim().slice(0, 80);
  if (q.length < 2) return [];
  const response = await fetch(`${GUTENDEX}?search=${encodeURIComponent(q)}`, {
    headers: { Accept: "application/json", "User-Agent": "loyalties.space library" },
    next: { revalidate: 86400 },
  });
  if (!response.ok) throw new Error("Gutendex did not answer.");
  const payload = (await response.json()) as { results?: GutendexBook[] };
  return (payload.results ?? []).map(toBook).filter((book): book is PublicDomainBook => Boolean(book)).slice(0, 12);
}

export async function loadPublicDomain(id: number): Promise<PublicDomainBook | null> {
  if (!Number.isInteger(id) || id < 1) return null;
  const response = await fetch(`${GUTENDEX}/${id}`, {
    headers: { Accept: "application/json", "User-Agent": "loyalties.space library" },
    next: { revalidate: 86400 },
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Gutendex did not answer.");
  return toBook((await response.json()) as GutendexBook);
}

export function stripGutenbergBoilerplate(raw: string): string {
  const start = raw.search(/\*\*\*\s*START OF (?:THE |THIS )?PROJECT GUTENBERG EBOOK/i);
  const end = raw.search(/\*\*\*\s*END OF (?:THE |THIS )?PROJECT GUTENBERG EBOOK/i);
  const body = start >= 0 ? raw.slice(raw.indexOf("\n", start) + 1, end >= 0 ? end : undefined) : raw;
  return body.replace(/\r\n/g, "\n").trim();
}

const MAX_CHARS = 500_000;

export async function loadPublicDomainText(book: PublicDomainBook): Promise<{ text: string; truncated: boolean; source: string } | null> {
  if (!book.textUrl) return null;
  const response = await fetch(book.textUrl, {
    headers: { "User-Agent": "loyalties.space library (public-domain reader)" },
    next: { revalidate: 86400 },
  });
  if (!response.ok) return null;
  const raw = await response.text();
  const cleaned = stripGutenbergBoilerplate(raw);
  return {
    text: cleaned.slice(0, MAX_CHARS),
    truncated: cleaned.length > MAX_CHARS,
    source: book.textUrl,
  };
}

/** Well-known public-domain ids. The reader still refuses a work unless Gutendex marks copyright false. */
export const STARTER_PUBLIC_DOMAIN = [
  { id: 1342, title: "Pride and Prejudice", author: "Austen, Jane" },
  { id: 84, title: "Frankenstein", author: "Shelley, Mary Wollstonecraft" },
  { id: 11, title: "Alice's Adventures in Wonderland", author: "Carroll, Lewis" },
  { id: 1661, title: "The Adventures of Sherlock Holmes", author: "Doyle, Arthur Conan" },
  { id: 2701, title: "Moby Dick", author: "Melville, Herman" },
] as const;
