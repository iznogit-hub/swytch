"use client";

import Link from "next/link";
import { AUTHOR_PROFILES } from "@/components/storefront/author-storefront";

export function ArtistPage({ authorSlug }: { authorSlug: string }) {
  const author = AUTHOR_PROFILES[authorSlug];
  if (!author) {
    return (
      <div className="st-page">
        <nav className="st-back" aria-label="Breadcrumb">
          <Link href="/directory">Directory</Link>
        </nav>
        <h1>Author page not on file</h1>
        <p className="st-lede">There is no public profile for this name yet. The directory is the full list.</p>
        <div className="st-actions">
          <Link className="st-btn" href="/directory">
            Open the directory
          </Link>
          <Link className="st-btn st-btn-ghost" href="/search">
            Search books
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="st-page">
      <nav className="st-back" aria-label="Breadcrumb">
        <Link href="/directory">Directory</Link>
      </nav>
      <header>
        <p className="st-kicker">{author.genre}</p>
        <h1>{author.penName}</h1>
        <p className="st-lede">{author.tagline}</p>
        <p>{author.bio}</p>
        <p className="st-note">{author.location}</p>
        <p className="st-note">Placeholder. A live follower count is not published on this page.</p>
      </header>
      <h2>Books</h2>
      <div className="st-grid">
        {author.books.map((book) => (
          <article key={book.id} className="st-card">
            <h3>{book.title}</h3>
            <p className="st-note">{book.format}</p>
            <p>{book.logline}</p>
            <p>{book.priceUsd === 0 ? "Free" : `Listed at $${book.priceUsd.toLocaleString("en-US")}`}</p>
            {book.magnetSlug ? (
              <Link className="st-btn" href={`/${book.magnetSlug}`}>
                Open
              </Link>
            ) : null}
          </article>
        ))}
      </div>
    </article>
  );
}
