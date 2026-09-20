import React from 'react';
import { PrismaClient } from '@prisma/client';
import { Redis } from '@upstash/redis';
import { HardDrive } from 'lucide-react';
import { DataStreamHUD, DataStreamPayload } from '@/components/dashboard/DataStreamHUD';
import { ScrapeTargetsManager } from '@/components/dashboard/ScrapeTargetsManager';

const prisma = new PrismaClient();
const redis = Redis.fromEnv();

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function DataCollectionPage() {
  let rawDataQueueSize = 0;
  let totalProcessed = 0;
  let recentData: any[] = [];

  try {
    // Fetch Redis stream length
    rawDataQueueSize = await redis.llen('os:raw_data_stream');

    // Fetch Prisma data
    totalProcessed = await prisma.processedData.count();
    recentData = await prisma.processedData.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  } catch (err) {
    console.error('Failed to fetch data for data-collection page:', err);
  }

  const payload: DataStreamPayload = {
    queueLength: rawDataQueueSize,
    totalProcessed,
    recentData,
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
          <HardDrive className="h-8 w-8 text-lime-400" />
          Data OS Command Center
        </h1>
        <p className="text-zinc-400 mt-2">
          Live monitoring of the Upstash Edge buffer and the DeepSeek processed intelligence Sink.
        </p>
      </div>

      <DataStreamHUD initialData={payload} />
      <ScrapeTargetsManager />
    </div>
  );
}
