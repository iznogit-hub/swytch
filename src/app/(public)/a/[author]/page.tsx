import type { Metadata } from "next";
import { AuthorHall } from "@/components/storefront/author-hall";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ author: string }> }): Promise<Metadata> {
  const { author } = await params;
  return {
    title: "Author",
    alternates: { canonical: absoluteUrl(`/netherfiend/a/${author}`) },
    robots: { index: false, follow: false },
  };
}

export default async function ShortAuthorPage({ params }: { params: Promise<{ author: string }> }) {
  const { author } = await params;
  return <AuthorHall authorSlug={author} />;
}
