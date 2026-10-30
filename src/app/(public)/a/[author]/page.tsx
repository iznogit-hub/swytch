import type { Metadata } from "next";
import { AuthorStorefront } from "@/components/storefront/author-storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ author: string }> }): Promise<Metadata> {
  const { author } = await params;
  return {
    title: `${author} · Sovereign Author Storefront`,
    description: `Author storefront on loyalties.space. Books, signed copies, official merch, secret vault bonus chapters, and 98% direct royalties.`,
    alternates: { canonical: absoluteUrl(`/a/${author}`) },
  };
}

export default async function ShortAuthorPage({ params }: { params: Promise<{ author: string }> }) {
  const { author } = await params;
  return <AuthorStorefront authorSlug={author} />;
}
