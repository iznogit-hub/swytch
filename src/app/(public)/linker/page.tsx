import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LinkerClient } from "@/components/linker/linker-client";
import { loadAllSyndicates, loadAllPings, loadAIMatches } from "@/lib/linker/load";
import { loadHouseDirectoryAuthors } from "@/lib/directory/load";
import { linkerEnabled } from "@/lib/flags";
import { keepOneHouse, penHouse, separateByPenName, textNamesBothHouses, type HouseTag } from "@/lib/pen-names";
import { getLocale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Linker · Author syndicates",
    description: "Author alliances, collaboration notes, and multi-author syndicate stores.",
    alternates: { canonical: absoluteUrl("/linker") },
  };
}

export default async function LinkerPage() {
  if (!linkerEnabled()) {
    notFound();
  }

  const locale = await getLocale();
  const [allSyndicates, allPings, allMatches, allAuthors] = await Promise.all([
    loadAllSyndicates(),
    loadAllPings(),
    loadAIMatches(),
    loadHouseDirectoryAuthors(),
  ]);
  const syndicates = keepOneHouse(allSyndicates, (store): HouseTag => {
    const names = store.authors.map((author) => author.penName).join(" ");
    if (textNamesBothHouses(names)) return "both";
    return penHouse(names);
  });
  const pings = keepOneHouse(allPings, (ping): HouseTag => penHouse(ping.authorName));
  const matches = keepOneHouse(allMatches, (match): HouseTag => {
    const blob = `${match.author1} ${match.author2}`;
    if (textNamesBothHouses(blob)) return "both";
    return penHouse(blob);
  });
  const authors = separateByPenName(allAuthors);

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
