import React from 'react';
import { PrismaClient } from '@prisma/client';
import { redis } from '@/lib/redis';
import { HardDrive } from 'lucide-react';
import { DataStreamHUD, DataStreamPayload } from '@/components/dashboard/DataStreamHUD';
import { ScrapeTargetsManager } from '@/components/dashboard/ScrapeTargetsManager';

const prisma = new PrismaClient();

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function DataCollectionPage() {
  let rawQueueLength = 0;
  let socialFirehoseLength = 0;
  let pseoBridgeLength = 0;
  let totalProcessed = 0;
  let recentData: any[] = [];

  try {
    const [rawLen, socialLen, pseoLen, count, data] = await Promise.all([
      redis.llen('os:raw_data_stream').catch(() => 0),
      redis.llen('swytch:live_intent_queue').catch(() => 0),
      redis.llen('os:pseo_keyword_queue_blog').catch(() => 0),
      prisma.processedData.count().catch(() => 0),
      prisma.processedData.findMany({
        orderBy: { createdAt: 'desc' },
        take: 50,
      }).catch(() => []),
    ]);

    rawQueueLength = Number(rawLen) || 0;
    socialFirehoseLength = Number(socialLen) || 0;
    pseoBridgeLength = Number(pseoLen) || 0;
    totalProcessed = count;
    recentData = data;
  } catch (err) {
    console.error('Failed to fetch data for data-collection page:', err);
  }

  const payload: DataStreamPayload = {
    rawQueueLength,
    socialFirehoseLength,
    pseoBridgeLength,
    totalProcessed,
    recentData,
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
          <HardDrive className="h-8 w-8 text-lime-400" />
          Data OS Command Center
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-500/10 border border-lime-500/20 text-xs font-semibold text-lime-400 ml-4">
            <span className="w-1.5 h-1.5 rounded-full bg-lime-500 animate-pulse"></span>
            Pipeline Ingestion Live
          </span>
        </h1>
        <p className="text-zinc-400 mt-2 text-sm max-w-2xl">
          Unified Edge telemetry: Playwright web scrapers, Reddit/Bluesky social firehose, DeepSeek AI intelligence sink, and automatic pSEO blog seeding bridge.
        </p>
      </div>

      <DataStreamHUD initialData={payload} />
      <ScrapeTargetsManager />
    </div>
  );
}
