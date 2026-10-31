import type { Metadata } from "next";
import { ArtistPage } from "@/components/studio/artist-page";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ author: string }> }): Promise<Metadata> {
  const { author } = await params;
  return {
    title: author,
    description: "Author page on loyalties.space.",
    alternates: { canonical: absoluteUrl(`/a/${author}`) },
  };
}

export default async function ShortAuthorPage({ params }: { params: Promise<{ author: string }> }) {
  const { author } = await params;
  return <ArtistPage authorSlug={author} />;
}
