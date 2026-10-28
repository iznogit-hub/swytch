import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";
import { claimAjGhost } from "@/lib/campaign/actions";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Claim the AJ Ghost book",
  description: "Claim the free AJ Ghost book. The newsletter is a separate choice and starts unticked.",
  alternates: { canonical: absoluteUrl("/netherfiend/claim/aj-ghost") },
};

const RESULT: Record<string, string> = {
  unconfirmed: "Check your inbox to confirm. Nothing is delivered before you confirm.",
  held: "Your claim is in the house ledger. The confirmation letter is not sending yet, because the list desk is not connected.",
  "book-only": "The book claim was handed to the list desk. The AJ Ghost newsletter was not, because that group is not connected. The book and the newsletter stay separate.",
  unstored: "The list desk is not open. Your address was not stored.",
  error: "The name, email, or book consent could not be read.",
  slow: "Too many attempts from this connection. Wait a little, then try again.",
};

export default async function AjGhostClaimPage({ searchParams }: { searchParams: Promise<{ result?: string }> }) {
  const result = (await searchParams).result;
  const note = result ? RESULT[result] : "";
  return (
    <section className="ls-wrap ls-section" id="opt-in">
      <header>
        <p className="ls-kicker">Free book</p>
        <h1>Claim the AJ Ghost book.</h1>
        <p className="ls-lede">
          A blurb has not been filed for this title, so this page does not invent one. The book claim and the AJ Ghost newsletter are two different lists.
        </p>
      </header>
      <Frame>
        <p className="ls-mark">Coming soon</p>
        {note ? (
          <p className="ls-alert" role="status">
            {note}
          </p>
        ) : null}
        <form action={claimAjGhost} className="ls-form">
          <label className="ls-hp">
            Company
            <input name="company" tabIndex={-1} autoComplete="off" />
          </label>
          <label>
            Name
            <input name="name" required autoComplete="name" maxLength={120} />
          </label>
          <label>
            Email
            <input name="email" type="email" required autoComplete="email" maxLength={200} />
          </label>
          <label className="ls-check">
            <input type="checkbox" name="consent" />
            <span>Send me the free AJ Ghost book. A confirmation comes first. This does not add me to a newsletter.</span>
          </label>
          <label className="ls-check">
            <input type="checkbox" name="ajGhostNewsletter" />
            <span>
              AJ Ghost newsletter. This is a separate list from the free book. Leave this unticked if you only want the book.
            </span>
          </label>
          <button className="ls-btn" type="submit">
            Claim the book
          </button>
        </form>
        <div className="ls-actions">
          <Link className="ls-btn ls-btn-ghost" href="/read/aj-ghost">
            Open the reading room
          </Link>
        </div>
      </Frame>
    </section>
  );
}
