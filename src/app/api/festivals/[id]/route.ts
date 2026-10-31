import { NextRequest, NextResponse } from "next/server";
import { loadFestivalById } from "@/lib/festivals/load";
import { festivalsEnabled } from "@/lib/flags";

export const dynamic = "force-dynamic";

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!festivalsEnabled()) {
    return NextResponse.json({ error: "SIGNAL_LOST: Feature disabled" }, { status: 404 });
  }

  const { id } = await context.params;
  const festival = await loadFestivalById(id);
  if (!festival) {
    return NextResponse.json({ error: "Festival not on the roster" }, { status: 404 });
  }

  return NextResponse.json({ festival });
}
