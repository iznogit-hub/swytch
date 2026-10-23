import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";
import { HOUSE_EMAIL, HOUSE_NAME } from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Unsubscribe",
  description: "Every loyalties.space letter carries a one-click unsubscribe link.",
  alternates: { canonical: absoluteUrl("/unsubscribe") },
};

export default function UnsubscribePage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Letters</p>
        <h1>Leave the list.</h1>
      </header>
      <Frame>
        <p>
          Every email from {HOUSE_NAME} carries a one-click unsubscribe link from the list desk. Open the latest letter and use that link. It takes effect without a reply.
        </p>
        <p>
          If the letter is missing, write to <a href={`mailto:${HOUSE_EMAIL}`}>{HOUSE_EMAIL}</a> from the address that should be removed. Name the list, if you know it.
        </p>
        <p>
          A download of Netherfiend does not put you on a list. Unsubscribing does not take the file back.
        </p>
        <div className="ls-actions">
          <Link className="ls-btn ls-btn-ghost" href="/privacy">
            Privacy
          </Link>
          <Link className="ls-btn ls-btn-ghost" href="/data-deletion">
            Ask for deletion
          </Link>
        </div>
      </Frame>
    </section>
  );
}
