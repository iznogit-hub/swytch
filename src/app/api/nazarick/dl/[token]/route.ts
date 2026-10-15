import { NextResponse } from "next/server";
import { streamDownload } from "@/lib/nazarick/delivery";
import { featureEnabled } from "@/lib/nazarick/flags";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, context: { params: Promise<{ token: string }> }) {
  if (!featureEnabled("NAZARICK_CHAPTERS_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  const { token } = await context.params;
  const result = await streamDownload(decodeURIComponent(token));
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });
  return new NextResponse(Buffer.from(result.bytes), {
    headers: {
      "Content-Type": result.contentType,
      "Content-Disposition": `attachment; filename="${result.filename}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
