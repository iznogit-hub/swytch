import { NextRequest, NextResponse } from "next/server";
import { queryDirectory } from "@/lib/directory/load";
import { directoryEnabled } from "@/lib/flags";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!directoryEnabled()) {
    return NextResponse.json({ error: "Directory is closed." }, { status: 404 });
  }

  const { searchParams } = request.nextUrl;
  const page = Number(searchParams.get("page") ?? "1");
  const result = await queryDirectory({
    genre: searchParams.get("genre") ?? undefined,
    category: searchParams.get("category") ?? undefined,
    q: searchParams.get("q") ?? undefined,
    page: Number.isFinite(page) ? page : 1,
    pageSize: 24,
  });

  return NextResponse.json({
    authors: result.entries,
    total: result.total,
    page: result.page,
    pageCount: result.pageCount,
    catalogTotal: result.catalogTotal,
  });
}

export async function POST(request: NextRequest) {
  if (!directoryEnabled()) {
    return NextResponse.json({ error: "Directory is closed." }, { status: 404 });
  }

  try {
    const body = await request.json();
    if (body?.action !== "propose_swap") {
      return NextResponse.json({ error: "Unknown action" }, { status: 400 });
    }
    if (!body.recipientPenName || typeof body.recipientPenName !== "string") {
      return NextResponse.json({ error: "A name is required." }, { status: 400 });
    }

    const proposal = {
      id: `swap-${Date.now()}`,
      recipientPenName: String(body.recipientPenName).slice(0, 120),
      senderName: String(body.senderName || "Anonymous").slice(0, 120),
      senderBook: String(body.senderBook || "Current release").slice(0, 160),
      proposedDate: String(body.proposedDate || "Upcoming season").slice(0, 80),
      note: String(body.note || "").slice(0, 500),
      status: "Noted",
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({ ok: true, proposal });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
