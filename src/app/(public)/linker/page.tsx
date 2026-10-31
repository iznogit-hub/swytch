import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LinkerClient } from "@/components/linker/linker-client";
import { loadAllSyndicates, loadAllPings, loadAIMatches } from "@/lib/linker/load";
import { loadAllDirectoryAuthors } from "@/lib/directory/load";
import { linkerEnabled } from "@/lib/flags";
import { getLocale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Linker · AI Author Syndicates & Co-Op Stores",
    description:
      "Beyond basic newsletter swaps. Linker uses AI matchmaking to build author alliances, trigger real-time collaboration pings, and launch multi-author Syndicate Stores.",
    alternates: { canonical: absoluteUrl("/linker") },
  };
}

export default async function LinkerPage() {
  if (!linkerEnabled()) {
    notFound();
  }

  const locale = await getLocale();
  const [syndicates, pings, matches, authors] = await Promise.all([
    loadAllSyndicates(),
    loadAllPings(),
    loadAIMatches(),
    loadAllDirectoryAuthors(),
  ]);

  return (
    <LinkerClient
      syndicates={syndicates}
      pings={pings}
      matches={matches}
      authors={authors}
      locale={locale}
    />
  );
}
