import { NextRequest, NextResponse } from "next/server";
import { loadBookText, toParagraphs } from "@/lib/library/read-text";
import { bookBankEnabled } from "@/lib/flags";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!bookBankEnabled()) {
    return NextResponse.json({ error: "The book bank is closed." }, { status: 404 });
  }

  const { id } = await context.params;
  const document = await loadBookText(id);
  if (!document) {
    return NextResponse.json({ error: "This title is not in the rights-cleared book bank, or the text did not arrive." }, { status: 404 });
  }

  const requested = Number(request.nextUrl.searchParams.get("chapter") ?? "0");
  const index = Number.isFinite(requested) ? Math.min(document.chapters.length - 1, Math.max(0, requested)) : 0;
  const chapter = document.chapters[index];

  return NextResponse.json({
    bookId: document.bookId,
    source: document.source,
    index,
    title: chapter.title,
    paragraphs: toParagraphs(chapter.text),
    chapters: document.chapters.map((item, chapterIndex) => ({ index: chapterIndex, title: item.title })),
  });
}
