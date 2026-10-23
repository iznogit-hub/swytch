import type { Metadata } from "next";
import Link from "next/link";
import { BookDownloads } from "@/components/storefront/book-downloads";
import { Frame } from "@/components/storefront/shell";
import { NetherfiendSubscribe } from "@/components/storefront/netherfiend-subscribe";
import { BRAND_NAME } from "@/config/storefront";
import { netherfiendListOpen } from "@/lib/nazarick/mailerlite";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `Letters about ${BRAND_NAME}`,
  description: "Ask for letters about Netherfiend. The free EPUB and PDF do not require an address.",
  alternates: { canonical: absoluteUrl("/netherfiend/subscribe") },
};

export default async function NetherfiendSubscribePage({ searchParams }: { searchParams: Promise<{ result?: string }> }) {
  const result = (await searchParams).result;
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">A free book · Izno</p>
        <h1>{BRAND_NAME}</h1>
        <p className="ls-lede">The files are yours. The letter is a separate choice.</p>
      </header>
      <Frame>
        <p>No sign-in. No email. Take either file.</p>
        <BookDownloads />
      </Frame>
      <Frame>
        <NetherfiendSubscribe open={netherfiendListOpen()} result={result} returnTo="page" />
      </Frame>
      <div className="ls-actions">
        <Link className="ls-btn ls-btn-ghost" href="/netherfiend">
          Back to the book
        </Link>
      </div>
    </section>
  );
}
