import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { featureEnabled } from "@/lib/nazarick/flags";
import { rateLimit } from "@/lib/nazarick/rate";
import { savePrivateFile } from "@/lib/nazarick/storage";

export const dynamic = "force-dynamic";

const ALLOWED = new Set(["application/pdf", "application/epub+zip", "text/plain", "application/octet-stream"]);

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_ONBOARDING_ENABLED")) {
    return NextResponse.json({ error: "Uploads are off." }, { status: 404 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`upload:${ip}`, 10, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many uploads." }, { status: 429 });
  }
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "File required." }, { status: 400 });
  if (file.size > 20 * 1024 * 1024) return NextResponse.json({ error: "Files are limited to 20 MB." }, { status: 400 });
  if (file.type && !ALLOWED.has(file.type) && !file.name.endsWith(".pdf") && !file.name.endsWith(".epub")) {
    return NextResponse.json({ error: "Upload a PDF, EPUB, or text file." }, { status: 400 });
  }
  const ext = file.name.toLowerCase().endsWith(".epub") ? "epub" : file.name.toLowerCase().endsWith(".txt") ? "txt" : "pdf";
  const key = `samples/${randomBytes(16).toString("hex")}.${ext}`;
  const bytes = new Uint8Array(await file.arrayBuffer());
  await savePrivateFile(key, bytes);
  return NextResponse.json({ ok: true, key, format: ext });
}
