import type { PrismaClient } from "@prisma/client";
import { nazarickDb } from "@/lib/nazarick/db";

export function databaseConfigured(): boolean {
  const url = process.env.DATABASE_URL?.trim() ?? "";
  if (!url) return false;
  if (url.includes("placeholder:placeholder")) return false;
  return url.startsWith("postgres");
}

export async function withDb<T>(fn: (db: PrismaClient) => Promise<T>): Promise<{ ok: true; value: T } | { ok: false }> {
  if (!databaseConfigured()) return { ok: false };
  try {
    return { ok: true, value: await fn(nazarickDb()) };
  } catch (error) {
    console.warn("[db]", error instanceof Error ? error.message : "unavailable");
    return { ok: false };
  }
}
