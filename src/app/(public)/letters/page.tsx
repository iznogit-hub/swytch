import type { Metadata } from "next";
import Link from "next/link";
import { Ink } from "@/components/comic/ink";
import { Stamp } from "@/components/comic/pieces";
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
    <section className="cb-issue" id="letters">
      <header className="cb-mast">
        <p className="cb-kicker">Letters · Issue</p>
        <h1>A tear-off for the post.</h1>
        <p className="cb-lede">The book is free without an address. The letter is a separate choice, and a confirmation comes first.</p>
      </header>
      <article className="cb-coupon">
        <div className="cb-coupon-head">
          <div className="cb-panel-art">
            <Ink scene="coupon" label="A mail coupon for letters about the book." />
          </div>
          <Stamp tone="free">Letters</Stamp>
          <p className="cb-note">{POSTAL_ADDRESS}</p>
        </div>
        <div className="cb-coupon-stub">
          <NetherfiendSubscribe open={netherfiendListOpen()} result={result} returnTo="letters" />
          <div className="cb-actions">
            <Link className="ls-btn ls-btn-ghost" href="/netherfiend">
              Back to the book
            </Link>
            <Link className="ls-btn ls-btn-ghost" href="/unsubscribe">
              Unsubscribe
            </Link>
          </div>
        </div>
      </article>
    </section>
  );
}
