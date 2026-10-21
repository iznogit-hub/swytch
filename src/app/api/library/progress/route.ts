import { NextResponse } from "next/server";
import { readerSession } from "@/auth";
import { databaseConfigured } from "@/lib/db-ready";
import { nazarickDb } from "@/lib/nazarick/db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const session = await readerSession();
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: "Sign in to keep progress." }, { status: 401 });
  if (!databaseConfigured()) return NextResponse.json({ error: "The ledger is not connected." }, { status: 503 });
  const slug = new URL(request.url).searchParams.get("slug") || "";
  if (!/^[a-z0-9-]{1,80}$/.test(slug)) return NextResponse.json({ position: 0 });
  const reader = await nazarickDb().shopReader.findUnique({ where: { email } });
  if (!reader) return NextResponse.json({ position: 0 });
  const row = await nazarickDb().readingProgress.findUnique({ where: { readerId_bookSlug: { readerId: reader.id, bookSlug: slug } } });
  return NextResponse.json({ position: row?.position ?? 0 });
}

export async function POST(request: Request) {
  const session = await readerSession();
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: "Sign in to keep progress." }, { status: 401 });
  if (!databaseConfigured()) return NextResponse.json({ error: "The ledger is not connected." }, { status: 503 });
  const body = (await request.json().catch(() => null)) as { slug?: unknown; position?: unknown } | null;
  const slug = typeof body?.slug === "string" ? body.slug : "";
  const position = typeof body?.position === "number" ? body.position : NaN;
  if (!/^[a-z0-9-]{1,80}$/.test(slug) || !Number.isFinite(position)) {
    return NextResponse.json({ error: "Unreadable progress." }, { status: 400 });
  }
  const clamped = Math.min(1, Math.max(0, position));
  const db = nazarickDb();
  const reader = await db.shopReader.findUnique({ where: { email } });
  if (!reader) return NextResponse.json({ error: "No reading account." }, { status: 404 });
  await db.readingProgress.upsert({
    where: { readerId_bookSlug: { readerId: reader.id, bookSlug: slug } },
    create: { readerId: reader.id, bookSlug: slug, position: clamped },
    update: { position: clamped },
  });
  return NextResponse.json({ ok: true, position: clamped });
}
