import type { Metadata } from "next";
import Link from "next/link";
import { CoverPlate } from "@/components/storefront/art";
import { Frame } from "@/components/storefront/shell";
import { claimNetherfiend } from "@/lib/campaign/actions";
import { FLAGSHIP, WEBSITE_INCLUDED } from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Claim the free book",
  description: "The page a reader reaches from the first Netherfiend letter.",
  alternates: { canonical: absoluteUrl("/netherfiend/claim") },
};

const RESULT: Record<string, string> = {
  unconfirmed: "Check your inbox to confirm. The book is not sent before you confirm.",
  held: "Your claim is in the house ledger. The confirmation letter is not sending yet, because the list desk is not connected.",
  unstored: "The list desk is not open. Your address was not stored.",
  error: "The name, email, or consent could not be read.",
  slow: "Too many attempts from this connection. Wait a little, then try again.",
};

export default async function ClaimPage({ searchParams }: { searchParams: Promise<{ result?: string }> }) {
  const result = (await searchParams).result;
  const note = result ? RESULT[result] : "";
  return (
    <section className="ls-wrap ls-section" id="opt-in">
      <header>
        <p className="ls-kicker">From the first letter</p>
        <h1>Claim {FLAGSHIP.title}.</h1>
        <p className="ls-lede">{FLAGSHIP.tagline} The free reader edition is claimed here, then opened in the library. The manuscript is marked coming soon until it is on the shelf.</p>
      </header>
      <Frame>
        <div className="ls-cover">
          <CoverPlate />
          <p className="ls-cover-note">{FLAGSHIP.author}</p>
        </div>
        {note ? (
          <p className="ls-alert" role="status">
            {note}
          </p>
        ) : null}
        <form action={claimNetherfiend} className="ls-form">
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
            <span>Send me the free reader edition of Netherfiend. A confirmation comes first.</span>
          </label>
          <button className="ls-btn" type="submit">
            Claim the book
          </button>
        </form>
        <div className="ls-actions">
          <Link className="ls-btn ls-btn-ghost" href="/read/netherfiend">
            Open the reading room
          </Link>
          <Link className="ls-btn ls-btn-ghost" href="/netherfiend/welcome">
            What the packages include
          </Link>
        </div>
        <p className="ls-note">{WEBSITE_INCLUDED}</p>
      </Frame>
    </section>
  );
}
