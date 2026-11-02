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
    <div className="st-page">
      <nav className="st-back" aria-label="Breadcrumb">
        <Link href="/library" className="inline-flex items-center gap-1.5">
          <ArrowLeft className="w-3.5 h-3.5" /> Library
        </Link>
      </nav>

      <article className="st-card mb-12">
        <BookAlbumHero book={book} />
        <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/10 flex flex-wrap gap-4 text-xs font-mono text-[var(--st-muted)]">
          <a href={book.epub_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-sky-400 hover:underline">
            <Download className="w-3.5 h-3.5" /> Download EPUB3
          </a>
          <a href={book.read_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-sky-400 hover:underline">
            <ExternalLink className="w-3.5 h-3.5" /> Project Gutenberg listing
          </a>
        </div>
      </article>

      {/* LibriVox catalog link when the house cannot stream the file */}
      {book.librivox_url && (
        <section className="mb-12 p-6 sm:p-8 rounded-3xl border border-white/20 dark:border-white/10 bg-white/75 dark:bg-[#140f0c]/85 backdrop-blur-2xl shadow-sm">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Headphones className="w-4 h-4 text-sky-400" />
                <span className="cyber-chip">
                  // LIBRIVOX PUBLIC DOMAIN AUDIOBOOK
                </span>
              </div>
              <h2
                className="text-2xl font-bold text-[var(--color-text)]"
                style={{ fontFamily: "var(--font-display, var(--st-font))" }}
              >
                Listen to {book.title}
              </h2>
              <p className="text-xs text-[var(--st-muted)] max-w-xl mt-1">
                {book.audio?.totaltime ? `${book.audio.totaltime}${book.audio.language ? ` · ${book.audio.language}` : ""}. ` : ""}
                The reading room plays the LibriVox tracks. The catalog link stays beside it.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link
                href={`/library/${book.id}/read#listen`}
                className="btn-ice px-5 py-2.5 font-mono font-bold text-xs uppercase tracking-wider rounded-2xl flex items-center gap-2"
              >
                Listen in Reader
              </Link>
              <a
                href={book.librivox_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:bg-sky-500/10 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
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
          <div className="mb-4 pb-2 border-b border-black/5 dark:border-white/10">
            <h2
              className="text-xl font-bold text-[var(--color-text)]"
              style={{ fontFamily: "var(--font-display, var(--st-font))" }}
            >
              More from {book.shelf}
            </h2>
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
