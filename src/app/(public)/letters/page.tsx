import type { Metadata } from "next";
import Link from "next/link";
import { SagaWalk } from "@/components/comic/saga-walk";
import { NetherfiendSubscribe } from "@/components/storefront/netherfiend-subscribe";
import { BRAND_NAME, POSTAL_ADDRESS } from "@/config/storefront";
import { netherfiendListOpen } from "@/lib/nazarick/mailerlite";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Letters",
  description: `Saga III, the letter-hall. Ask for letters about ${BRAND_NAME}. The free EPUB and PDF do not require an address.`,
  alternates: { canonical: absoluteUrl("/letters") },
};

export default async function LettersPage({ searchParams }: { searchParams: Promise<{ result?: string }> }) {
  const result = (await searchParams).result;
  return (
    <>
      <SagaWalk
        sagaId="saga-3"
        lede="Saga III. The first three founding authors do not inherit a ghost town. The letters leave only after a reader confirms."
      />
      <section className="cb-issue" id="letters">
        <header className="cb-mast">
          <p className="cb-kicker">Letters · The tear-off</p>
          <h2>A tear-off for the post.</h2>
          <p className="cb-lede">The book is free without an address. The letter is a separate choice, and a confirmation comes first.</p>
        </header>
        <article className="cb-coupon">
          <div className="cb-coupon-head">
            <p className="cb-caption">The chapter above is the ghost town. This stub is how a founding author asks for letters about {BRAND_NAME}.</p>
            <p className="cb-note">{POSTAL_ADDRESS}</p>
          </div>
          <div className="cb-coupon-stub">
            <NetherfiendSubscribe open={netherfiendListOpen()} result={result} returnTo="letters" />
            <div className="cb-actions">
              <Link className="ls-btn ls-btn-ghost" href="/netherfiend">
                The book, Saga VII
              </Link>
              <Link className="ls-btn ls-btn-ghost" href="/unsubscribe">
                Unsubscribe
              </Link>
            </div>
          </div>
        </article>
      </section>
    </>
  );
}
