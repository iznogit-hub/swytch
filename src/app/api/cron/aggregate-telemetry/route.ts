import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { Redis } from '@upstash/redis';

export const runtime = 'edge';

const prisma = new PrismaClient();
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

interface TelemetryPayload {
  intent: Record<string, string>;
  screenWidth: number;
  screenHeight: number;
  referrer: string;
  geo: {
    country: string;
    city: string;
  };
  userAgent: string;
  ip: string;
  timestamp: number;
}

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    const secret = process.env.CRON_SECRET || 'swytch_cron_secret_dev';
    
    if (authHeader !== `Bearer ${secret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Atomic pop of up to 1000 items
    const rawEvents: string[] | null = await redis.rpop('swytch:telemetry_stream', 1000);

    if (!rawEvents || rawEvents.length === 0) {
      return NextResponse.json({ message: 'No telemetry events to process.' });
    }

    // Grouping map: key -> { country, city, dominantIntent, count }
    const groupMap = new Map<string, { country: string; city: string; dominantIntent: string; count: number }>();

    for (const item of rawEvents) {
      try {
        const payload = (typeof item === 'string' ? JSON.parse(item) : item) as TelemetryPayload;
        
        const country = payload.geo?.country || 'UNKNOWN';
        const city = payload.geo?.city || 'UNKNOWN';
        // Extract the primary intent value (e.g. from the 'energy' or first key)
        const dominantIntent = Object.values(payload.intent || {})[0] || 'NONE';

        const groupKey = `${country}|${city}|${dominantIntent}`;
        
        if (groupMap.has(groupKey)) {
          groupMap.get(groupKey)!.count += 1;
        } else {
          groupMap.set(groupKey, { country, city, dominantIntent, count: 1 });
        }
      } catch (parseErr) {
        console.error('[Telemetry Parsing Error]', parseErr, item);
      }
    }

    if (groupMap.size === 0) {
      return NextResponse.json({ message: 'Failed to parse any valid events.' });
    }

    // Bulk upsert using Prisma transactions
    const upserts = Array.from(groupMap.values()).map(group => 
      prisma.audienceSegment.upsert({
        where: {
          country_city_dominantIntent: {
            country: group.country,
            city: group.city,
            dominantIntent: group.dominantIntent
          }
        },
        update: {
          hitCount: { increment: group.count }
        },
        create: {
          country: group.country,
          city: group.city,
          dominantIntent: group.dominantIntent,
          hitCount: group.count
        }
      })
    );

    await prisma.$transaction(upserts);

    return NextResponse.json({
      success: true,
      processedEvents: rawEvents.length,
      audienceSegmentsUpdated: groupMap.size
    });

  } catch (error: any) {
    console.error('[Telemetry Aggregation Error]', error);
    return NextResponse.json({ error: 'Failed to aggregate telemetry', details: error.message }, { status: 500 });
  }
}
