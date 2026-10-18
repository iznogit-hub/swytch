import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CoverPlate } from "@/components/storefront/art";
import { BookPurchase } from "@/components/storefront/book-purchase";
import { Frame } from "@/components/storefront/shell";
import { bookBySlug, BOOK_PRICE_NOTICE, priceLabel, SHELF } from "@/config/bookstore";
import { FLAGSHIP } from "@/config/storefront";

export function generateStaticParams() {
  return SHELF.map((book) => ({ slug: book.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const book = bookBySlug(slug);
  if (!book) return { title: "Book" };
  return {
    title: book.title,
    description: book.forSale ? `${book.title} by ${book.author}. ${book.note}` : `${book.title} by ${book.author} is free.`,
  };
}

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = bookBySlug(slug);
  if (!book) notFound();
  return (
    <section className="ls-wrap ls-section">
      <p className="ls-kicker">{book.genre}</p>
      <div className="ls-detail">
        <Frame className="ls-book">
          <div className="ls-mini" data-wash={book.wash}>
            <CoverPlate />
            <span>{book.forSale ? "Cover to come" : "Free book"}</span>
          </div>
        </Frame>
        <div>
          <h1>{book.title}</h1>
          <p className="ls-lede">{book.author}</p>
          <p>{book.slug === "nazarick" ? FLAGSHIP.summary : book.note}</p>
          <p>{book.forSale ? <span className="ls-mark">Seed price</span> : null} {priceLabel(book)}</p>
          {book.forSale ? <p className="ls-note">{BOOK_PRICE_NOTICE}</p> : <p>This book is not sold. The letter on the gate is how a reader asks for it.</p>}
          <BookPurchase slug={book.slug} forSale={book.forSale} />
          <p>
            <Link href="/catalog">Back to the shelf</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
