import { NextResponse } from "next/server";
import { grantStatus } from "@/lib/nazarick/delivery";
import { featureEnabled } from "@/lib/nazarick/flags";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  if (!featureEnabled("NAZARICK_CHAPTERS_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  const { id } = await context.params;
  const status = await grantStatus(id);
  if (!status) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json(status);
}
