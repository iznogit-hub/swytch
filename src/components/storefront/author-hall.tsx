import Link from "next/link";
import { EmptyHall } from "@/components/storefront/empty-hall";
import { Frame } from "@/components/storefront/shell";
import { WEBSITE_INCLUDED } from "@/config/storefront";
import { withDb } from "@/lib/db-ready";

export async function AuthorHall({ authorSlug }: { authorSlug: string }) {
  const result = await withDb((db) =>
    db.nzAuthor.findUnique({
      where: { authorSlug },
      include: { books: true },
    }),
  );
  if (!result.ok) {
    return (
      <EmptyHall
        kicker="Author"
        title="This hall cannot be read."
        body="The ledger is not connected. No author is invented in its place."
      />
    );
  }
  const author = result.value;
  if (!author) {
    return (
      <EmptyHall
        kicker="Author"
        title="This name is not on the shelf."
        body="No author record uses this slug. When one is filed, the books will show here."
      />
    );
  }
  const preview = author.siteMode !== "unlocked";
  return (
    <section className="ls-wrap ls-section">
      {preview ? <p className="ls-notice">Preview. The public site opens with a founding package. {WEBSITE_INCLUDED}</p> : null}
      <p className="ls-kicker">Author</p>
      <h1>{author.penName}</h1>
      {author.books.length === 0 ? <p className="ls-lede">No books are filed under this name yet.</p> : null}
      <ul className="ls-grid">
        {author.books.map((book) => (
          <Frame key={book.id}>
            <h2>{book.title}</h2>
            <p>{book.logline || "No logline filed."}</p>
            <div className="ls-actions">
              <Link className="ls-btn ls-btn-ghost" href={`/netherfiend/books/${book.slug}`}>
                Book page
              </Link>
              {book.magnetEnabled ? (
                <Link className="ls-btn ls-btn-ghost" href={`/netherfiend/read/${book.slug}`}>
                  Free chapter
                </Link>
              ) : null}
            </div>
          </Frame>
        ))}
      </ul>
    </section>
  );
}
