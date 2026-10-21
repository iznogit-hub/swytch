import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";
import { STARTER_PUBLIC_DOMAIN } from "@/lib/library/gutendex";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Reading room",
  description: "Read in the browser. Public-domain works open here. House titles say so when the manuscript is not on the shelf.",
  alternates: { canonical: absoluteUrl("/read") },
};

export default function ReadIndexPage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Reading room</p>
        <h1>Open a book.</h1>
        <p className="ls-lede">House titles and public-domain works. Progress waits for a signed-in reader when the ledger is connected.</p>
      </header>
      <div className="ls-grid ls-grid-2">
        <Frame>
          <h2>Netherfiend</h2>
          <p>Coming soon. Every card is a door.</p>
          <Link className="ls-btn" href="/read/netherfiend">Open</Link>
        </Frame>
        <Frame>
          <h2>AJ Ghost</h2>
          <p>Placeholder. A blurb has not been filed.</p>
          <Link className="ls-btn ls-btn-ghost" href="/read/aj-ghost">Open</Link>
        </Frame>
        {STARTER_PUBLIC_DOMAIN.map((book) => (
          <Frame key={book.id}>
            <p className="ls-office">Public domain</p>
            <h2>{book.title}</h2>
            <p>{book.author}</p>
            <Link className="ls-btn ls-btn-ghost" href={`/read/pd-${book.id}`}>Read</Link>
          </Frame>
        ))}
      </div>
    </section>
  );
}
