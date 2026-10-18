import type { Metadata } from "next";
import { nazarickDb } from "@/lib/nazarick/db";
import { absoluteUrl } from "@/lib/nazarick/site";
import { withUtm } from "@/lib/nazarick/utm";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ bookSlug: string }> }): Promise<Metadata> {
  const { bookSlug } = await params;
  const book = await nazarickDb().nzBook.findUnique({ where: { slug: bookSlug }, include: { author: true } });
  return {
    title: { absolute: book ? `${book.title} · ${book.author.penName}` : "Book · Netherfiend" },
    description: book?.logline ?? undefined,
    alternates: { canonical: absoluteUrl(`/netherfiend/books/${bookSlug}`) },
    robots: { index: Boolean(book?.seoIndexed), follow: Boolean(book?.seoIndexed) },
  };
}

export default async function BookPage({ params }: { params: Promise<{ bookSlug: string }> }) {
  const { bookSlug } = await params;
  const book = await nazarickDb().nzBook.findUnique({ where: { slug: bookSlug }, include: { author: true } });
  if (!book) notFound();
  const links = Array.isArray(book.existingLinks) ? (book.existingLinks as string[]) : [];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    genre: book.genre,
    description: book.logline,
    author: { "@type": "Person", name: book.author.penName },
    url: absoluteUrl(`/netherfiend/books/${book.slug}`),
  };
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="text-xs uppercase tracking-[0.16em] text-[#d4652f]">{book.author.penName}</p>
      <h1 className="mt-2 font-serif text-5xl">{book.title}</h1>
      <p className="mt-4 text-[#d9cbb8]">{book.logline}</p>
      <p className="mt-4 text-sm leading-relaxed">{book.summary}</p>
      <ul className="mt-6 space-y-2 text-sm">
        {links.map((link) => (
          <li key={link}>
            <a href={withUtm(link, { source: "nazarick", medium: "book-page", campaign: book.slug, content: "retailer" })}>
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
