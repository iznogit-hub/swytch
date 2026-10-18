import type { Metadata } from "next";
import { nazarickDb } from "@/lib/nazarick/db";
import { ReaderForm } from "@/components/nazarick/reader-form";
import { absoluteUrl } from "@/lib/nazarick/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ bookSlug: string }> }): Promise<Metadata> {
  const { bookSlug } = await params;
  const book = await nazarickDb().nzBook.findUnique({ where: { slug: bookSlug }, include: { author: true } });
  if (!book) return { title: { absolute: "Chapter · Netherfiend" } };
  return {
    title: { absolute: `${book.title} · ${book.author.penName}` },
    description: book.logline ?? book.title,
    alternates: { canonical: absoluteUrl(`/netherfiend/read/${book.slug}`) },
  };
}

export default async function ReadPage({ params }: { params: Promise<{ bookSlug: string }> }) {
  const { bookSlug } = await params;
  const book = await nazarickDb().nzBook.findUnique({ where: { slug: bookSlug }, include: { author: true } });
  if (!book || !book.magnetEnabled) notFound();
  const config = (book.config ?? {}) as { legal?: { consent_text?: string }; book?: { content_warnings?: string[] } };
  const consent = config.legal?.consent_text || `Send me the sample and occasional emails from ${book.author.penName}. Unsubscribe anytime.`;
  const warnings = book.contentWarnings.length ? book.contentWarnings : config.book?.content_warnings ?? [];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    author: { "@type": "Person", name: book.author.penName },
    genre: book.genre,
    description: book.logline,
    url: absoluteUrl(`/netherfiend/read/${book.slug}`),
  };
  return (
    <div className="mx-auto max-w-xl px-5 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="text-xs uppercase tracking-[0.16em] text-[#d4652f]">{book.author.penName}</p>
      <h1 className="mt-3 font-serif text-5xl">{book.title}</h1>
      <p className="mt-4 text-lg text-[#d9cbb8]">{book.logline}</p>
      <p className="mt-4 text-sm leading-relaxed text-[#b7aa98]">{book.summary}</p>
      {warnings.length > 0 && <p className="mt-4 text-sm">Content notes: {warnings.join(", ")}</p>}
      <ReaderForm slug={book.slug} consentText={consent} />
    </div>
  );
}
