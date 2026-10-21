import type { Metadata } from "next";
import Link from "next/link";
import { EmptyHall } from "@/components/storefront/empty-hall";
import { Frame } from "@/components/storefront/shell";
import { withDb } from "@/lib/db-ready";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Books",
  description: "Books on the Netherfiend shelf.",
  alternates: { canonical: absoluteUrl("/netherfiend/books") },
};

export default async function BooksIndexPage() {
  const result = await withDb((db) => db.nzBook.findMany({ include: { author: true }, orderBy: { title: "asc" }, take: 60 }));
  if (!result.ok) {
    return (
      <EmptyHall
        kicker="Books"
        title="The shelf cannot be read."
        body="The ledger is not connected, so this page will not pretend a catalog is here. House titles still have their own doors."
      />
    );
  }
  if (result.value.length === 0) {
    return (
      <EmptyHall
        kicker="Books"
        title="No author books are filed yet."
        body="When an author record is in the ledger, it will show here. Netherfiend and the public-domain room are already open."
      />
    );
  }
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Books</p>
        <h1>On the shelf.</h1>
      </header>
      <div className="ls-grid ls-grid-2">
        {result.value.map((book) => (
          <Frame key={book.id}>
            <p className="ls-office">{book.author.penName}</p>
            <h2>
              <Link href={`/netherfiend/books/${book.slug}`}>{book.title}</Link>
            </h2>
            <p>{book.logline || "No logline filed."}</p>
          </Frame>
        ))}
      </div>
    </section>
  );
}
