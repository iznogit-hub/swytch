import type { Metadata } from "next";
import Link from "next/link";
import { nazarickDb } from "@/lib/nazarick/db";
import { absoluteUrl } from "@/lib/nazarick/site";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: { absolute: "Saved · Nazarick" },
  robots: { index: false, follow: false },
};

export default async function ThanksPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  if (!token) notFound();
  const author = await nazarickDb().nzAuthor.findUnique({
    where: { statusToken: token },
    include: { books: true },
  });
  if (!author) notFound();
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-serif text-5xl">Config saved</h1>
      <p className="mt-4 text-[#d9cbb8]">
        {author.penName} is on {author.tier}. The website is {author.siteMode}. Payment status: {author.paymentStatus}.
        Billing is not connected, so nothing was charged.
      </p>
      <ul className="mt-6 space-y-2 text-sm">
        <li>
          <Link href={`/nazarick/a/${author.authorSlug}`}>Author page</Link>
        </li>
        {author.books.map((book) => (
          <li key={book.id}>
            {book.title}
            {book.magnetEnabled && (
              <>
                {" "}
                · <Link href={`/nazarick/read/${book.slug}`}>chapter page</Link>
              </>
            )}
            {book.seoIndexed && (
              <>
                {" "}
                · <Link href={`/nazarick/books/${book.slug}`}>book page</Link>
              </>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm">
        <Link href={`/nazarick/authors/status/${author.statusToken}`}>Status</Link>
      </p>
      <p className="mt-8 text-xs text-[#8f8376]">Canonical host {absoluteUrl("/nazarick")}</p>
    </div>
  );
}
