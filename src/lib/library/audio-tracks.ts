import { getBookAudio, getBookBankBookById } from "@/lib/library/book-bank";

export interface AudioTrack {
  title: string;
  url: string;
  seconds: number;
}

interface ArchiveFile {
  name?: string;
  format?: string;
  title?: string;
  track?: string;
  length?: string;
  size?: string;
}

const memory = new Map<string, AudioTrack[]>();

export function archiveIdentifier(zipUrl: string): string | null {
  const match = zipUrl.match(/archive\.org\/compress\/([^/?#]+)/i);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

function preferListenCopies(files: ArchiveFile[]): ArchiveFile[] {
  const mp3 = files.filter((file) => typeof file.name === "string" && file.name.toLowerCase().endsWith(".mp3"));
  const compact = mp3.filter(
    (file) => file.format === "64Kbps MP3" || /_64kb\.mp3$/i.test(file.name || "")
  );
  return (compact.length ? compact : mp3).slice().sort((a, b) => trackIndex(a) - trackIndex(b));
}

function trackIndex(file: ArchiveFile): number {
  const track = Number(String(file.track || "").split("/")[0]);
  if (Number.isFinite(track) && track > 0) return track;
  const fromName = (file.name || "").match(/(\d{1,3})/);
  return fromName ? Number(fromName[1]) : 999;
}

export async function loadAudiobookTracks(bookId: string): Promise<AudioTrack[]> {
  const cached = memory.get(bookId);
  if (cached) return cached;

  const book = await getBookBankBookById(bookId);
  if (!book) return [];
  const audio = await getBookAudio(book.id);
  const identifier = audio?.zip_url ? archiveIdentifier(audio.zip_url) : null;
  if (!identifier) {
    memory.set(book.id, []);
    return [];
  }

  try {
    const response = await fetch(`https://archive.org/metadata/${encodeURIComponent(identifier)}`, {
      signal: AbortSignal.timeout(10000),
      headers: { Accept: "application/json", "User-Agent": "loyalties.space library (public-domain reader)" },
      next: { revalidate: 60 * 60 * 24 * 7 },
    });
    if (!response.ok) return [];
    const payload = (await response.json()) as { files?: ArchiveFile[] };
    const chosen = preferListenCopies(payload.files ?? []);
    const tracks = chosen.slice(0, 80).map((file) => {
      const name = file.name || "";
      const seconds = Number(file.length);
      return {
        title: (file.title || name.replace(/_/g, " ").replace(/\.mp3$/i, "")).trim(),
        url: `https://archive.org/download/${encodeURIComponent(identifier)}/${name.split("/").map(encodeURIComponent).join("/")}`,
        seconds: Number.isFinite(seconds) ? Math.round(seconds) : 0,
      };
    });
    memory.set(book.id, tracks);
    return tracks;
  } catch {
    return [];
  }
}
