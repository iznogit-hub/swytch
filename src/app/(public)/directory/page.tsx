import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DirectoryClient } from "@/components/directory/directory-client";
import { queryDirectory } from "@/lib/directory/load";
import { directoryEnabled } from "@/lib/flags";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Directory",
    description: "Authors, festival organisers, illustrators, publishers, book clubs, editors, bookshops, and agents.",
    alternates: { canonical: absoluteUrl("/directory") },
  };
}

export default async function DirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; genre?: string; q?: string; page?: string }>;
}) {
  if (!directoryEnabled()) notFound();

  const params = await searchParams;
  const page = Number(params.page);
  const result = await queryDirectory({
    category: params.category,
    genre: params.genre,
    q: params.q,
    page: Number.isFinite(page) ? page : 1,
    pageSize: 24,
  });

  return (
    <DirectoryClient
      result={result}
      category={params.category || "all"}
      genre={params.genre || "all"}
      query={params.q?.trim() || ""}
    />
  );
}
