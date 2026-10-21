import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Deletion status",
  description: "A confirmation code is a reference. This page does not invent a completed deletion.",
  robots: { index: false, follow: false },
};

export default async function DeletionStatusPage({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const code = ((await searchParams).code ?? "").replace(/[^\w-]/g, "").slice(0, 120);
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Deletion status</p>
        <h1>This page does not claim the record is gone.</h1>
      </header>
      <Frame>
        {code ? <p>Reference: {code}</p> : <p>No confirmation code was supplied.</p>}
        <p>The ledger on this page is not connected to a deletion log. A code, including one issued by a platform callback, is only a reference until the house writes back.</p>
        <div className="ls-actions">
          <Link className="ls-btn" href="/data-deletion">
            How to ask
          </Link>
        </div>
      </Frame>
    </section>
  );
}
