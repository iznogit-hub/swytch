import { NextResponse } from "next/server";
import { narrateConfigured, synthesizeSpeech } from "@/lib/library/tts";
import { rateLimit } from "@/lib/nazarick/rate";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!narrateConfigured()) return NextResponse.json({ mode: "browser" }, { status: 503 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`tts:${ip}`, 20, 60 * 1000)) return NextResponse.json({ error: "Slow down." }, { status: 429 });
  const body = (await request.json().catch(() => null)) as { text?: unknown; lang?: unknown } | null;
  const text = typeof body?.text === "string" ? body.text.trim().slice(0, 1500) : "";
  const lang = typeof body?.lang === "string" ? body.lang.slice(0, 16) : "en-US";
  if (text.length < 2) return NextResponse.json({ error: "Nothing to speak." }, { status: 400 });
  const spoken = await synthesizeSpeech(text, lang);
  if (spoken.mode === "browser") return NextResponse.json({ mode: "browser" }, { status: 503 });
  if (spoken.mode === "url") return NextResponse.json({ url: spoken.url });
  return new NextResponse(Buffer.from(spoken.bytes), {
    headers: { "Content-Type": spoken.contentType, "Cache-Control": "no-store" },
  });
}
