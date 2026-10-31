import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HouseReader } from "@/components/library/house-reader";
import { bookBankEnabled } from "@/lib/flags";
import { loadAudiobookTracks } from "@/lib/library/audio-tracks";
import { getBookBankBookById } from "@/lib/library/book-bank";
import { loadBookText, toParagraphs } from "@/lib/library/read-text";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const book = await getBookBankBookById(id);
  if (!book) return { title: "Reader" };
  return {
    title: `Read ${book.title}`,
    description: `Read ${book.title} by ${book.author} in the house reading room.`,
    alternates: { canonical: absoluteUrl(`/library/${book.id}/read`) },
  };
}

export default async function LibraryReadPage({ params }: { params: Promise<{ id: string }> }) {
  if (!bookBankEnabled()) notFound();

  const { id } = await params;
  const book = await getBookBankBookById(id);
  if (!book) notFound();

  const [document, tracks] = await Promise.all([loadBookText(book.id), loadAudiobookTracks(book.id)]);

  if (!document) {
    return (
      <section className="cb-issue" style={{ maxWidth: 760 }}>
        <header className="cb-mast">
          <p className="cb-kicker">{book.shelf}</p>
          <h1>{book.title}</h1>
          <p className="cb-lede">By {book.author}. The plain text did not arrive from the source on file. Nothing was written in its place.</p>
        </header>
        <p>
          <Link href={`/library/${book.id}`}>Return to the album</Link>
        </p>
        {book.read_url ? (
          <p>
            <a href={book.read_url} target="_blank" rel="noopener noreferrer">
              Source record
            </a>
          </p>
        ) : null}
      </section>
    );
  }

  const first = document.chapters[0];

  return (
    <HouseReader
      bookId={book.id}
      title={book.title}
      author={book.author}
      shelf={book.shelf}
      year={book.year}
      licence={book.licence}
      coverUrl={book.cover_url}
      gutenbergId={book.gutenberg_id}
      initialChapter={0}
      chapters={document.chapters.map((chapter, index) => ({ index, title: chapter.title }))}
      initialParagraphs={toParagraphs(first.text)}
      tracks={tracks}
      librivoxUrl={book.librivox_url}
      audioLabel={book.audio?.totaltime || ""}
    />
  );
}
