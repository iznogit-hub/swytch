import JSZip from "jszip";
import { getBookBankBookById, type BookBankBook } from "@/lib/library/book-bank";

export interface ReaderChapter {
  title: string;
  text: string;
}

export interface ReaderDocument {
  bookId: string;
  source: string;
  chapters: ReaderChapter[];
}

const WORD_HEADING =
  /^(?:chapter|book|part|stave|adventure|letter|epistle|volume|canto)\s+(?:[0-9]+|[ivxlcdm]+)\b.{0,90}$/i;
const ROMAN_TITLE = /^[IVXLC]{1,8}\.\s+[A-Z][A-Z0-9 \-',:]{2,70}$/;

function isHeading(line: string): boolean {
  return WORD_HEADING.test(line) || ROMAN_TITLE.test(line);
}

const memory = new Map<string, ReaderDocument>();
const MEMORY_CAP = 6;

function remember(id: string, doc: ReaderDocument) {
  if (memory.has(id)) memory.delete(id);
  memory.set(id, doc);
  while (memory.size > MEMORY_CAP) {
    const oldest = memory.keys().next().value;
    if (oldest === undefined) break;
    memory.delete(oldest);
  }
}

export function stripGutenbergBoilerplate(raw: string): string {
  const start = raw.search(/\*\*\*\s*START OF (?:THE |THIS )?PROJECT GUTENBERG EBOOK/i);
  const end = raw.search(/\*\*\*\s*END OF (?:THE |THIS )?PROJECT GUTENBERG EBOOK/i);
  const body = start >= 0 ? raw.slice(raw.indexOf("\n", start) + 1, end >= 0 ? end : undefined) : raw;
  return body.replace(/\r\n/g, "\n").replace(/\u0000/g, "").trim();
}

export function toParagraphs(text: string): string[] {
  const blocks = text
    .split(/\n{2,}/)
    .map((part) => part.replace(/[ \t]+\n/g, "\n").trim())
    .filter(Boolean);
  if (blocks.length >= 2) return blocks;
  const lines = text
    .split(/\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  return lines.length ? lines : text.trim() ? [text.trim()] : [];
}

function chunkPassages(text: string): ReaderChapter[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < 1800) return [{ title: "Full text", text }];
  const size = 1600;
  const chapters: ReaderChapter[] = [];
  for (let index = 0; index < words.length; index += size) {
    chapters.push({
      title: `Passage ${chapters.length + 1}`,
      text: words.slice(index, index + size).join(" "),
    });
  }
  return chapters;
}

/** Split a public-domain text into chapters. Every word is kept. */
export function splitChapters(raw: string): ReaderChapter[] {
  const cleaned = stripGutenbergBoilerplate(raw);
  if (!cleaned) return [];

  const lines = cleaned.split("\n");
  const buckets: { title: string; lines: string[] }[] = [];
  let current = { title: "Opening", lines: [] as string[] };

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.length > 0 && trimmed.length < 100 && isHeading(trimmed)) {
      if (current.lines.some((entry) => entry.trim())) buckets.push(current);
      current = { title: trimmed, lines: [] };
    } else {
      current.lines.push(line);
    }
  }
  if (current.lines.some((entry) => entry.trim())) buckets.push(current);

  let chapters = buckets
    .map((bucket) => ({ title: bucket.title, text: bucket.lines.join("\n").trim() }))
    .filter((chapter) => chapter.text.length > 0);

  if (chapters.length === 0 || chapters.length > 160) {
    return chunkPassages(cleaned);
  }
  if (chapters.length === 1) {
    return chunkPassages(chapters[0].text);
  }
  return chapters;
}

function allowedSource(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    if (host === "gutenberg.org" || host.endsWith(".gutenberg.org")) return true;
    if (host === "ws-export.wmcloud.org") return true;
    if (host === "standardebooks.org" || host.endsWith(".standardebooks.org")) return true;
    if (host.endsWith(".wikisource.org")) return true;
    return false;
  } catch {
    return false;
  }
}

function sameFamily(requestUrl: string, finalUrl: string): boolean {
  try {
    const requested = new URL(requestUrl).hostname.replace(/^www\./, "");
    const finalHost = new URL(finalUrl).hostname.replace(/^www\./, "");
    return finalHost === requested || finalHost.endsWith(`.${requested}`) || requested.endsWith(`.${finalHost}`);
  } catch {
    return false;
  }
}

async function fetchBody(url: string): Promise<{ text?: string; bytes?: ArrayBuffer; finalUrl: string } | null> {
  if (!allowedSource(url)) return null;
  const response = await fetch(url, {
    redirect: "follow",
    signal: AbortSignal.timeout(14000),
    headers: {
      "User-Agent": "loyalties.space library (public-domain reader)",
      Accept: "text/plain, application/epub+zip, application/xhtml+xml, */*",
    },
    next: { revalidate: 60 * 60 * 24 * 7 },
  });
  if (!response.ok) return null;
  if (!sameFamily(url, response.url) && !allowedSource(response.url)) return null;
  const type = response.headers.get("content-type") || "";
  if (type.includes("epub") || url.includes(".epub")) {
    const bytes = await response.arrayBuffer();
    if (bytes.byteLength > 18_000_000) return null;
    return { bytes, finalUrl: response.url };
  }
  const text = await response.text();
  if (text.length < 200) return null;
  if (text.length > 2_500_000) return { text: text.slice(0, 2_500_000), finalUrl: response.url };
  return { text, finalUrl: response.url };
}

function decodeEntities(value: string): string {
  return value
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, code: string) => {
      const point = Number(code);
      return Number.isFinite(point) ? String.fromCodePoint(point) : "";
    });
}

export function htmlToText(html: string): string {
  const withoutNoise = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "");
  const withBreaks = withoutNoise
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|h1|h2|h3|h4|h5|li|blockquote|tr|section)>/gi, "\n\n");
  return decodeEntities(withBreaks.replace(/<[^>]+>/g, ""))
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function manifestHrefs(opf: string): Map<string, string> {
  const map = new Map<string, string>();
  for (const tag of opf.match(/<item\b[^>]*>/gi) ?? []) {
    const id = tag.match(/\bid="([^"]+)"/i)?.[1];
    const href = tag.match(/\bhref="([^"]+)"/i)?.[1];
    if (id && href) map.set(id, href);
  }
  return map;
}

export async function epubBytesToText(bytes: ArrayBuffer): Promise<string> {
  const zip = await JSZip.loadAsync(bytes);
  const opfName = Object.keys(zip.files).find((name) => name.toLowerCase().endsWith(".opf"));
  const parts: string[] = [];

  if (opfName) {
    const opf = await zip.files[opfName].async("string");
    const manifest = manifestHrefs(opf);
    const spine = [...opf.matchAll(/<itemref\b[^>]*idref="([^"]+)"/gi)].map((match) => match[1]);
    const base = opfName.includes("/") ? opfName.slice(0, opfName.lastIndexOf("/")) : "";
    for (const id of spine) {
      const href = manifest.get(id);
      if (!href || !/\.x?html?$/i.test(href.split("?")[0])) continue;
      const decoded = decodeURIComponent(href.split("?")[0]);
      const path = base ? `${base}/${decoded}` : decoded;
      const file = zip.file(path) || zip.file(decoded);
      if (!file) continue;
      const text = htmlToText(await file.async("string"));
      if (text) parts.push(text);
    }
  }

  if (parts.length === 0) {
    const names = Object.keys(zip.files)
      .filter((name) => /\.x?html?$/i.test(name) && !/toc|nav|cover/i.test(name))
      .sort();
    for (const name of names) {
      const text = htmlToText(await zip.files[name].async("string"));
      if (text) parts.push(text);
    }
  }

  return parts.join("\n\n").trim();
}

async function textForBook(book: BookBankBook): Promise<{ text: string; source: string } | null> {
  const candidates = [book.text_url, book.epub_url, book.read_url].filter((url) => url && allowedSource(url));
  for (const url of candidates) {
    try {
      const body = await fetchBody(url);
      if (!body) continue;
      if (body.bytes) {
        const text = await epubBytesToText(body.bytes);
        if (text.length > 200) return { text, source: body.finalUrl };
        continue;
      }
      if (body.text && /<html[\s>]/i.test(body.text.slice(0, 400))) {
        const text = htmlToText(body.text);
        if (text.length > 200) return { text, source: body.finalUrl };
        continue;
      }
      if (body.text) return { text: body.text, source: body.finalUrl };
    } catch {
      /* try the next source on the card */
    }
  }
  return null;
}

export async function loadBookText(id: string): Promise<ReaderDocument | null> {
  const cached = memory.get(id);
  if (cached) return cached;

  const book = await getBookBankBookById(id);
  if (!book) return null;

  const loaded = await textForBook(book);
  if (!loaded) return null;

  const chapters = splitChapters(loaded.text).filter((chapter) => chapter.text.trim().length > 0);
  if (chapters.length === 0) return null;

  const doc: ReaderDocument = { bookId: book.id, source: loaded.source, chapters };
  remember(book.id, doc);
  return doc;
}
