import { NextRequest, NextResponse } from "next/server";
import { filterDirectoryAuthors } from "@/lib/directory/load";
import { directoryEnabled } from "@/lib/flags";
import { separateByPenName } from "@/lib/pen-names";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!directoryEnabled()) {
    return NextResponse.json({ error: "SIGNAL_LOST: Feature disabled" }, { status: 404 });
  }

  const { searchParams } = request.nextUrl;
  const genre = searchParams.get("genre") ?? undefined;
  const swapStatus = searchParams.get("swapStatus") ?? undefined;
  const query = searchParams.get("q") ?? undefined;

  const authors = separateByPenName(
    await filterDirectoryAuthors({
      genre,
      swapStatus,
      query,
    }),
    query
  );

  return NextResponse.json({
    authors,
    total: authors.length,
  });
}
