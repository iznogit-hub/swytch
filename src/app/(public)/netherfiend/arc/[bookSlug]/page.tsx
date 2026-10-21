import type { Metadata } from "next";
import { ArcForm } from "@/components/nazarick/arc-form";
import { EmptyHall } from "@/components/storefront/empty-hall";
import { withDb } from "@/lib/db-ready";
import { absoluteUrl } from "@/lib/nazarick/site";

export async function generateMetadata({ params }: { params: Promise<{ bookSlug: string }> }): Promise<Metadata> {
  const { bookSlug } = await params;
  return {
    title: { absolute: `ARC · ${bookSlug}` },
    alternates: { canonical: absoluteUrl(`/netherfiend/arc/${bookSlug}`) },
  };
}

export const dynamic = "force-dynamic";

export default async function ArcPage({ params }: { params: Promise<{ bookSlug: string }> }) {
  const { bookSlug } = await params;
  const found = await withDb((db) =>
    db.nzBook.findUnique({
      where: { slug: bookSlug },
      include: { author: true, campaigns: true },
    }),
  );
  if (!found.ok) {
    return <EmptyHall kicker="ARC" title="The team book is closed." body="The ledger is not connected. No team is invented here." />;
  }
  const book = found.value;
  if (!book || book.campaigns.length === 0) {
    return <EmptyHall kicker="ARC" title="No advance team is open for this book." body="A review is not required, and none is invented on an empty page." />;
  }
  return (
    <div className="mx-auto max-w-xl px-5 py-16">
      <h1 className="font-serif text-5xl">ARC · {book.title}</h1>
      <p className="mt-4 text-[#d9cbb8]">
        {book.author.penName} is sharing an advance copy. A review is not required. Nothing is offered in exchange.
        Suggested disclosure: “I received a free advance copy and am leaving this review voluntarily.”
      </p>
      {book.contentWarnings.length > 0 && <p className="mt-4 text-sm">Content notes: {book.contentWarnings.join(", ")}</p>}
      <ArcForm slug={book.slug} />
    </div>
  );
}
