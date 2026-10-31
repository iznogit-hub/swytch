import type { Metadata } from "next";
import Link from "next/link";
import { NetherfiendSubscribe } from "@/components/storefront/netherfiend-subscribe";
import { BRAND_NAME, POSTAL_ADDRESS } from "@/config/storefront";
import { netherfiendListOpen } from "@/lib/nazarick/mailerlite";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Letters",
  description: `Ask for letters about ${BRAND_NAME}. The free EPUB and PDF do not require an address.`,
  alternates: { canonical: absoluteUrl("/letters") },
};

export default async function LettersPage({ searchParams }: { searchParams: Promise<{ result?: string }> }) {
  const result = (await searchParams).result;
  return (
    <section className="st-page" id="letters">
      <header>
        <p className="st-kicker">Letters</p>
        <h1>Ask for a letter.</h1>
        <p className="st-lede">The book is free without an address. A letter is a separate choice, and a confirmation comes first.</p>
        <p className="st-note">{POSTAL_ADDRESS}</p>
      </header>
      <div className="st-card">
        <NetherfiendSubscribe open={netherfiendListOpen()} result={result} returnTo="letters" />
        <div className="st-actions">
          <Link className="st-btn st-btn-ghost" href="/netherfiend">
            The free book
          </Link>
          <Link className="st-btn st-btn-ghost" href="/unsubscribe">
            Unsubscribe
          </Link>
        </div>
      </div>
    </section>
  );
}
