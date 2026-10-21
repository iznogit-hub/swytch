import { NextResponse } from "next/server";
import { databaseConfigured, withDb } from "@/lib/db-ready";
import { getRedis, redisConfigured } from "@/lib/redis";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  let redis = false;
  if (redisConfigured()) {
    try {
      const client = getRedis();
      const pong = await client?.ping();
      redis = pong === "PONG";
    } catch {
      redis = false;
    }
  }

  let db = false;
  if (databaseConfigured()) {
    const probe = await withDb((prisma) => prisma.$queryRaw`SELECT 1`);
    db = probe.ok;
  }

  const webhooks = Boolean(process.env.RAZORPAY_WEBHOOK_SECRET);
  const ok = db && redis;
  return NextResponse.json({ db, redis, webhooks }, { status: ok ? 200 : 503 });
}
