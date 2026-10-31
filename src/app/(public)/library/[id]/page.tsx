import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, Headphones, ExternalLink, ArrowLeft, Download, ShieldCheck, Tag } from "lucide-react";
import { getBookBankBookById, getBookBankBooksByShelf } from "@/lib/library/book-bank";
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
      <article className="p-6 sm:p-8 rounded-2xl border-4 border-[var(--cb-line)] bg-[var(--cb-panel)] shadow-[8px_8px_0_var(--cb-gutter)] mb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Cover Art Column */}
          <div className="md:col-span-4 flex flex-col items-center">
            <div className="relative w-full max-w-[280px] aspect-[2/3] border-4 border-[var(--cb-line)] bg-stone-950 shadow-[6px_6px_0_var(--cb-gutter)] overflow-hidden rounded-lg">
              <Image
                src={book.cover_url}
                alt={book.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 280px, 320px"
                unoptimized
              />

              <div className="absolute top-2 left-2 flex flex-col gap-1">
                <span className="px-2 py-0.5 text-[10px] font-black font-mono tracking-wider bg-[var(--cb-crimson)] text-white border border-black shadow-[1px_1px_0_#000] uppercase rounded-sm">
                  FREE READ
                </span>
                {book.librivox_url && (
                  <span className="px-2 py-0.5 text-[10px] font-black font-mono tracking-wider bg-[var(--cb-gold)] text-black border border-black shadow-[1px_1px_0_#000] uppercase rounded-sm flex items-center gap-1">
                    <Headphones className="w-3 h-3" /> AUDIOBOOK
                  </span>
                )}
              </div>
            </div>

            <div className="mt-3 text-center">
              <p className="text-xs font-mono text-[var(--cb-ink-soft)]">
                Project Gutenberg #{book.gutenberg_id} · {book.year}
              </p>
            </div>
          </div>

          {/* Book Dossier Details Column */}
          <div className="md:col-span-8 flex flex-col justify-between h-full">
            <div>
              {/* Shelf & Tags Header */}
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <span className="px-2.5 py-0.5 text-xs font-mono font-bold uppercase tracking-wider rounded border border-[var(--cb-crimson)] bg-[var(--cb-paper)] text-[var(--cb-crimson)]">
                  {book.shelf}
                </span>
                <span className="px-2.5 py-0.5 text-xs font-mono font-bold uppercase tracking-wider rounded border border-[var(--cb-line)] bg-[var(--cb-panel)] text-[var(--cb-ink-soft)]">
                  Pace: {book.pace}
                </span>
              </div>

              {/* Title & Author */}
              <h1
                className="text-3xl sm:text-4xl font-black text-[var(--cb-ink)] leading-tight mb-2"
                style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
              >
                {book.title}
              </h1>
              <p className="text-base sm:text-lg font-serif italic text-[var(--cb-ink-soft)] mb-4">
                By {book.author}
              </p>

              {/* Mood & Tropes */}
              <div className="p-4 rounded-xl border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] mb-6">
                <div className="mb-2 text-xs font-mono uppercase tracking-wider text-[var(--cb-ink-soft)] flex items-center gap-1.5 font-bold">
                  <Tag className="w-3.5 h-3.5 text-[var(--cb-crimson)]" />
                  Mood & Tropes
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {book.mood.map((m) => (
                    <span
                      key={m}
                      className="px-2 py-0.5 text-xs font-mono rounded bg-[var(--cb-panel)] border border-[var(--cb-line)] text-[var(--cb-ink)]"
                    >
                      ~ {m}
                    </span>
                  ))}
                  {book.tropes.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-xs font-mono font-semibold rounded bg-[var(--cb-panel)] border border-[var(--cb-gold)] text-[var(--cb-gold)]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Primary Call to Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Link
                  href={`/read/pd-${book.gutenberg_id}`}
                  className="flex-1 min-w-[200px] flex items-center justify-center gap-2 py-3.5 px-6 bg-[var(--cb-crimson)] text-white font-bold text-sm uppercase tracking-wider rounded-xl border-3 border-[var(--cb-line)] shadow-[4px_4px_0_var(--cb-gutter)] hover:translate-y-[-1px] transition-transform"
                >
                  <BookOpen className="w-4 h-4" />
                  Read Free on Screen
                </Link>

                {book.librivox_url && (
                  <a
                    href={book.librivox_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[200px] flex items-center justify-center gap-2 py-3.5 px-6 bg-[var(--cb-gold)] text-black font-bold text-sm uppercase tracking-wider rounded-xl border-3 border-[var(--cb-line)] shadow-[4px_4px_0_var(--cb-gutter)] hover:translate-y-[-1px] transition-transform"
                  >
                    <Headphones className="w-4 h-4" />
                    Listen Free (LibriVox)
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* Additional Download & Source Links */}
              <div className="pt-4 border-t-2 border-[var(--cb-line)] flex flex-wrap gap-4 text-xs font-mono text-[var(--cb-ink-soft)]">
                <a
                  href={book.epub_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-[var(--cb-crimson)] hover:underline"
                >
                  <Download className="w-3.5 h-3.5" /> Download EPUB3
                </a>
                <span>·</span>
                <a
                  href={book.read_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-[var(--cb-crimson)] hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Project Gutenberg Listing
                </a>
              </div>
            </div>

            {/* Licence Box */}
            <div className="mt-6 p-3 rounded-lg border border-[var(--cb-line)] bg-[var(--cb-paper)]/70 text-[11px] font-mono text-[var(--cb-ink-soft)] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Licence: {book.licence}</span>
            </div>
          </div>
        </div>
      </article>

      {/* LibriVox Audio Player Box (if present) */}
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
                Recorded by volunteer readers across the world. Public domain audio streamed or downloaded directly without account creation.
              </p>
            </div>

            <a
              href={book.librivox_url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[var(--cb-gold)] text-black font-mono font-bold text-xs uppercase tracking-wider rounded-lg border-2 border-[var(--cb-line)] shadow-[3px_3px_0_var(--cb-gutter)] flex items-center gap-2 hover:translate-y-[-1px] transition-transform"
            >
              <span>Open LibriVox Audio</span>
              <ExternalLink className="w-4 h-4" />
            </a>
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
