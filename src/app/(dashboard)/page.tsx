import { PrismaClient } from '@prisma/client';
import { Redis } from '@upstash/redis';
import { LiveTelemetryHUD } from '@/components/dashboard/LiveTelemetryHUD';

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

export interface TelemetryPayload {
  queues: {
    liveIntentQueue: number;
    executionQueue: number;
    processingQueue: number;
    telemetryStream: number;
  };
  crm: {
    totalConverted: number;
    recentLeads: {
      phoneNumber: string | null;
      telegramId: string | null;
      topic: string;
      source: string;
      updatedAt: Date;
    }[];
    audienceSegments: {
      dominantIntent: string;
      _sum: {
        hitCount: number | null;
      };
    }[];
  };
}

export default async function DashboardPage() {
  // Fetch Redis Queue Lengths
  const [liveIntentQueue, executionQueue, processingQueue, telemetryStream] = await Promise.all([
    redis.llen('swytch:live_intent_queue').catch(() => 0),
    redis.llen('swytch:execution_queue').catch(() => 0),
    redis.llen('swytch:processing_queue').catch(() => 0),
    redis.llen('swytch:telemetry_stream').catch(() => 0),
  ]);

  // Fetch Prisma CRM Aggregates
  const [totalConverted, recentLeads, audienceSegments] = await Promise.all([
    prisma.liveIntentLead.count({ where: { status: 'CONVERTED' } }),
    prisma.liveIntentLead.findMany({
      where: { status: 'CONVERTED' },
      select: {
        phoneNumber: true,
        telegramId: true,
        topic: true,
        source: true,
        updatedAt: true,
      },
      orderBy: { updatedAt: 'desc' },
      take: 5,
    }),
    prisma.audienceSegment.groupBy({
      by: ['dominantIntent'],
      _sum: { hitCount: true },
      orderBy: { _sum: { hitCount: 'desc' } },
    }),
  ]);

  const payload: TelemetryPayload = {
    queues: {
      liveIntentQueue: liveIntentQueue || 0,
      executionQueue: executionQueue || 0,
      processingQueue: processingQueue || 0,
      telemetryStream: telemetryStream || 0,
    },
    crm: {
      totalConverted,
      recentLeads,
      audienceSegments,
    },
  };

  return <LiveTelemetryHUD initialData={payload} />;
}
