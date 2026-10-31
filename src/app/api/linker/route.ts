import { NextRequest, NextResponse } from "next/server";
import { loadAllSyndicates, loadAllPings, loadAIMatches } from "@/lib/linker/load";
import { linkerEnabled } from "@/lib/flags";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!linkerEnabled()) {
    return NextResponse.json({ error: "SIGNAL_LOST: Feature disabled" }, { status: 404 });
  }

  const { searchParams } = request.nextUrl;
  const type = searchParams.get("type"); // "syndicates" | "pings" | "matches" | all

  const [syndicates, pings, matches] = await Promise.all([
    loadAllSyndicates(),
    loadAllPings(),
    loadAIMatches(),
  ]);

  if (type === "syndicates") return NextResponse.json({ syndicates });
  if (type === "pings") return NextResponse.json({ pings });
  if (type === "matches") return NextResponse.json({ matches });

  return NextResponse.json({
    syndicates,
    pings,
    matches,
  });
}
