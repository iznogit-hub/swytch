import { NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';

export const runtime = 'edge';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

export async function POST(req: Request) {
  try {
    const payload = await req.json();

    // Extract Vercel specific headers for rich Edge telemetry
    const country = req.headers.get('x-vercel-ip-country') || 'UNKNOWN';
    const city = req.headers.get('x-vercel-ip-city') || 'UNKNOWN';
    const userAgent = req.headers.get('user-agent') || 'UNKNOWN';
    const ip = req.headers.get('x-forwarded-for') || 'UNKNOWN';

    const enrichedPayload = {
      ...payload,
      geo: { country, city },
      userAgent,
      ip: ip.split(',')[0], // Take first IP if multiple
      timestamp: Date.now(),
    };

    // Atomic append to Redis stream (non-blocking for Postgres)
    await redis.lpush('swytch:telemetry_stream', JSON.stringify(enrichedPayload));

    // Optional: Keep stream size bounded to prevent memory bloat
    await redis.ltrim('swytch:telemetry_stream', 0, 9999);

    return NextResponse.json({ success: true });
  } catch (error) {
    // Fail silently so sendBeacon doesn't bubble errors to the client console
    console.error('[Telemetry Error]:', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}
