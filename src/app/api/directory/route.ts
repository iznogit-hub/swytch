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

export async function POST(request: NextRequest) {
  if (!directoryEnabled()) {
    return NextResponse.json({ error: "SIGNAL_LOST: Feature disabled" }, { status: 404 });
  }

  try {
    const body = await request.json();
    const action = body?.action;

    if (action === "propose_swap") {
      const { recipientPenName, recipientEmail, senderName, senderBook, proposedDate, note } = body;
      if (!recipientPenName) {
        return NextResponse.json({ error: "Recipient pen name required" }, { status: 400 });
      }

      const proposal = {
        id: `swap-${Date.now()}`,
        recipientPenName,
        recipientEmail: recipientEmail || "",
        senderName: senderName || "Anonymous Sovereign",
        senderBook: senderBook || "Upcoming Title",
        proposedDate: proposedDate || "Upcoming season",
        note: note || "",
        status: "Dispatched",
        createdAt: new Date().toISOString(),
      };

      return NextResponse.json({ ok: true, proposal });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
