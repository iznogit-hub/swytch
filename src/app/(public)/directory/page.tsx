import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DirectoryClient } from "@/components/directory/directory-client";
import { loadAllDirectoryAuthors } from "@/lib/directory/load";
import { directoryEnabled } from "@/lib/flags";
import { separateByPenName } from "@/lib/pen-names";
import { getLocale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Author Directory & Swap Network",
    description:
      "Find indie book authors categorized by genre. Browse featured books and connect directly for newsletter swaps and cross-promotions.",
    alternates: { canonical: absoluteUrl("/directory") },
  };
}

export default async function DirectoryPage() {
  if (!directoryEnabled()) {
    notFound();
  }

  const locale = await getLocale();
  const authors = separateByPenName(await loadAllDirectoryAuthors());

  return <DirectoryClient initialAuthors={authors} locale={locale} />;
}
