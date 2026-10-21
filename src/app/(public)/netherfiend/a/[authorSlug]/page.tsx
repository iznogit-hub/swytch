import type { Metadata } from "next";
import { AuthorHall } from "@/components/storefront/author-hall";
import { withDb } from "@/lib/db-ready";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ authorSlug: string }> }): Promise<Metadata> {
  const { authorSlug } = await params;
  const result = await withDb((db) => db.nzAuthor.findUnique({ where: { authorSlug } }));
  const author = result.ok ? result.value : null;
  const index = author?.siteMode === "unlocked";
  return {
    title: { absolute: author ? `${author.penName} · Netherfiend` : "Author · Netherfiend" },
    alternates: { canonical: absoluteUrl(`/netherfiend/a/${authorSlug}`) },
    robots: { index, follow: index },
  };
}

export default async function AuthorSitePage({ params }: { params: Promise<{ authorSlug: string }> }) {
  const { authorSlug } = await params;
  return <AuthorHall authorSlug={authorSlug} />;
}
