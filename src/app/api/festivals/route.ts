import { NextRequest, NextResponse } from "next/server";
import { filterFestivals, toFestivalListItem, type FestivalTier } from "@/lib/festivals/load";
import { festivalsEnabled } from "@/lib/flags";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!festivalsEnabled()) {
    return NextResponse.json({ error: "SIGNAL_LOST: Feature disabled" }, { status: 404 });
  }

  const { searchParams } = request.nextUrl;
  const tierParam = searchParams.get("tier");
  const country = searchParams.get("country") ?? undefined;
  const language = searchParams.get("language") ?? undefined;
  const genre = searchParams.get("genre") ?? undefined;
  const month = searchParams.get("month") ?? undefined;
  const format = searchParams.get("format") ?? undefined;
  const q = searchParams.get("q") ?? undefined;
  const sort = (searchParams.get("sort") as "date" | "tier" | "name" | "country") ?? "tier";

  let tier: FestivalTier[] | undefined;
  if (tierParam) {
    tier = tierParam
      .split(",")
      .map((t) => t.trim().toUpperCase())
      .filter((t): t is FestivalTier => ["T1", "T2", "T3", "T4"].includes(t));
  }

  const results = await filterFestivals({
    tier,
    country,
    language,
    genre,
    month,
    format,
    q,
    sort,
  });

  const festivals = results.map(toFestivalListItem);

  return NextResponse.json({
    festivals,
    total: festivals.length,
  });
}
