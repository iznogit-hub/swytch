import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Headphones, ExternalLink, ArrowLeft, Download } from "lucide-react";
import { getBookBankBookById, getBookBankBooksByShelf } from "@/lib/library/book-bank";
import { BookAlbumHero } from "@/components/book-bank/book-album-hero";
import { BookRailCard } from "@/components/book-bank/book-rail-card";
import { bookBankEnabled } from "@/lib/flags";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const book = await getBookBankBookById(id);
  if (!book) {
    return { title: "Book Not Found · Book Bank" };
  }

  return {
    title: `${book.title} · Book Bank`,
    description: `Read ${book.title} by ${book.author} (${book.year}) free in the Book Bank. Public Domain reader edition with LibriVox audio.`,
    alternates: { canonical: absoluteUrl(`/library/${book.id}`) },
    openGraph: {
      title: `${book.title} · Book Bank`,
      description: `Read ${book.title} by ${book.author} (${book.year}) free in the Book Bank.`,
      images: [book.cover_url],
    },
  };
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!bookBankEnabled()) {
    notFound();
  }

  const { id } = await params;
  const book = await getBookBankBookById(id);
  if (!book) {
    notFound();
  }

  const relatedBooks = (await getBookBankBooksByShelf(book.shelf))
    .filter((b) => b.id !== book.id)
    .slice(0, 5);

  return (
    <div className="cb-issue" style={{ maxWidth: 1100 }}>
      {/* Back button */}
      <nav className="mb-6">
        <Link
          href="/library"
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[var(--cb-crimson)] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Return to Book Bank Shelves
        </Link>
      </nav>

      {/* Main Book Dossier Plate */}
      <article className="ls-album p-6 sm:p-8 rounded-2xl border-4 border-[var(--cb-line)] bg-[var(--cb-panel)] shadow-[8px_8px_0_var(--cb-gutter)] mb-12">
        <BookAlbumHero book={book} />
        <div className="mt-6 pt-4 border-t-2 border-[var(--cb-line)] flex flex-wrap gap-4 text-xs font-mono text-[var(--cb-ink-soft)]">
          <a href={book.epub_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-[var(--cb-crimson)] hover:underline">
            <Download className="w-3.5 h-3.5" /> Download EPUB3
          </a>
          <a href={book.read_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-[var(--cb-crimson)] hover:underline">
            <ExternalLink className="w-3.5 h-3.5" /> Project Gutenberg listing
          </a>
        </div>
      </article>

      {/* LibriVox catalog link when the house cannot stream the file */}
      {book.librivox_url && (
        <section className="mb-12 p-6 rounded-2xl border-3 border-[var(--cb-gold)] bg-[var(--cb-caption)] shadow-[5px_5px_0_var(--cb-gutter)]">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Headphones className="w-4 h-4 text-[var(--cb-gold)]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--cb-gold)]">
                  LibriVox Public Domain Audiobook
                </span>
              </div>
              <h3
                className="text-xl font-bold"
                style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
              >
                Listen to {book.title}
              </h3>
              <p className="text-xs text-[var(--cb-ink-soft)] max-w-xl mt-1">
                {book.audio?.totaltime ? `${book.audio.totaltime}${book.audio.language ? ` · ${book.audio.language}` : ""}. ` : ""}
                The reading room plays the LibriVox tracks. The catalog link stays beside it.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href={`/library/${book.id}/read#listen`}
                className="px-5 py-2.5 bg-[var(--cb-gold)] text-black font-mono font-bold text-xs uppercase tracking-wider rounded-lg border-2 border-[var(--cb-line)] shadow-[3px_3px_0_var(--cb-gutter)] flex items-center gap-2"
              >
                Listen in the reader
              </Link>
              <a
                href={book.librivox_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[var(--cb-panel)] font-mono font-bold text-xs uppercase tracking-wider rounded-lg border-2 border-[var(--cb-line)] flex items-center gap-2"
              >
                <span>LibriVox catalog</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Related Titles from the same shelf */}
      {relatedBooks.length > 0 && (
        <section className="mb-12">
          <div className="mb-4 pb-2 border-b-2 border-[var(--cb-line)]">
            <h3
              className="text-xl font-bold"
              style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
            >
              More from {book.shelf}
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {relatedBooks.map((relBook) => (
              <BookRailCard key={relBook.id} book={relBook} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
