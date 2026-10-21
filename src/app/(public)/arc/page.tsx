import type { Metadata } from "next";
import Link from "next/link";
import { EmptyHall } from "@/components/storefront/empty-hall";
import { Frame } from "@/components/storefront/shell";
import { withDb } from "@/lib/db-ready";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ARC teams",
  description: "Advance teams. A review is never required.",
  alternates: { canonical: absoluteUrl("/arc") },
};

export default async function ArcIndexPage() {
  const result = await withDb((db) =>
    db.nzArcCampaign.findMany({ include: { book: { include: { author: true } } }, orderBy: { createdAt: "desc" }, take: 40 }),
  );
  if (!result.ok) {
    return <EmptyHall kicker="ARC" title="The team book is closed." body="The ledger is not connected. No team is invented in its place." />;
  }
  if (result.value.length === 0) {
    return <EmptyHall kicker="ARC" title="No advance team is open." body="When a campaign is filed, it will be listed here. A review is never bought." />;
  }
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">ARC</p>
        <h1>Advance teams.</h1>
        <p className="ls-lede">A review is not required. Nothing is offered in exchange for a star.</p>
      </header>
      <div className="ls-grid">
        {result.value.map((campaign) => (
          <Frame key={campaign.id}>
            <h2>
              <Link href={`/netherfiend/arc/${campaign.book.slug}`}>{campaign.book.title}</Link>
            </h2>
            <p>{campaign.book.author.penName}</p>
          </Frame>
        ))}
      </div>
    </section>
  );
}
