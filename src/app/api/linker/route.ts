import { NextRequest, NextResponse } from "next/server";
import { loadAllSyndicates, loadAllPings, loadAIMatches } from "@/lib/linker/load";
import { linkerEnabled } from "@/lib/flags";
import { keepOneHouse, penHouse, textNamesBothHouses, type HouseTag } from "@/lib/pen-names";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!linkerEnabled()) {
    return NextResponse.json({ error: "SIGNAL_LOST: Feature disabled" }, { status: 404 });
  }

  const { searchParams } = request.nextUrl;
  const type = searchParams.get("type"); // "syndicates" | "pings" | "matches" | all

  const [allSyndicates, allPings, allMatches] = await Promise.all([
    loadAllSyndicates(),
    loadAllPings(),
    loadAIMatches(),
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

  if (type === "syndicates") return NextResponse.json({ syndicates });
  if (type === "pings") return NextResponse.json({ pings });
  if (type === "matches") return NextResponse.json({ matches });

  return NextResponse.json({
    syndicates,
    pings,
    matches,
  });
}
