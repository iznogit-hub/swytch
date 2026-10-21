import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Data deletion",
  description: "How to ask loyalties.space to delete an address or an account.",
  alternates: { canonical: absoluteUrl("/data-deletion") },
};

export default function DataDeletionPage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Data deletion</p>
        <h1>Ask for a record to be removed.</h1>
      </header>
      <Frame>
        <p>
          Write from the email on the account, or from the address you used on a form, and name what should be removed: the list signup, the order, or the reading progress. The house does not treat a form on this page as already completed.
        </p>
        <p>A platform callback may issue a confirmation code. That code is a reference. It is not proof that the record is already gone.</p>
        <div className="ls-actions">
          <Link className="ls-btn" href="/data-deletion/status">
            Look up a confirmation code
          </Link>
          <Link className="ls-btn ls-btn-ghost" href="/privacy">
            Privacy
          </Link>
        </div>
      </Frame>
    </section>
  );
}
