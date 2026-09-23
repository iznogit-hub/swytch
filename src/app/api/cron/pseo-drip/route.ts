import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { Redis } from '@upstash/redis';
import { verifyCronSecret } from '@/lib/cron-auth';
import { LLMRouter } from '@/lib/llm-router';

const prisma = new PrismaClient();
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

export const maxDuration = 60; // Allow Vercel to run this for up to 60s
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    // 1. Authenticate Cron Caller
    if (!verifyCronSecret(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const searchParams = req.nextUrl.searchParams;
    const limit = Math.min(Math.max(Number(searchParams.get('limit')) || 10, 1), 25);
    const targetCluster = searchParams.get('cluster') || 'blog';

    // 2. Fetch Preferred Model from Redis
    let preferredModel: 'groq' | 'xai' = 'groq';
    try {
      const storedModel = await redis.get<string>('os:pseo_model');
      if (storedModel === 'xai' || storedModel === 'groq') {
        preferredModel = storedModel;
      }
    } catch (e) {
      console.warn('[PSEO Drip Cron] Could not fetch os:pseo_model, defaulting to groq.');
    }

    // 3. Pop Keywords from Redis Queues
    const clusterQueueKey = `os:pseo_keyword_queue_${targetCluster}`;
    const legacyQueueKey = 'os:pseo_keyword_queue';
    const keywords: string[] = [];

    for (let i = 0; i < limit; i++) {
      const kw = await redis.rpop<string>(clusterQueueKey);
      if (kw) {
        keywords.push(kw);
      } else {
        break;
      }
    }

    if (keywords.length < limit) {
      const remainingNeeded = limit - keywords.length;
      for (let i = 0; i < remainingNeeded; i++) {
        const kw = await redis.rpop<string>(legacyQueueKey);
        if (kw) {
          keywords.push(kw);
        } else {
          break;
        }
      }
    }

    if (keywords.length === 0) {
      return NextResponse.json({
        status: 'Idle',
        message: `No keywords queued in ${clusterQueueKey} or ${legacyQueueKey}.`,
        processedCount: 0,
      }, { status: 200 });
    }

    // 4. Process Batch with Controlled Pacing
    const processedResults = [];

    for (const keyword of keywords) {
      const generation = await LLMRouter.generateArticle({
        topic: keyword,
        cluster: targetCluster,
        preferredModel,
      });

      const slug = keyword
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

      if (!generation || !generation.content) {
        await prisma.pseoPage.upsert({
          where: { slug },
          update: {
            topic: keyword,
            cluster: targetCluster,
            status: 'FAILED',
            failureReason: 'LLMRouter generation failed on all tiers',
          },
          create: {
            slug,
            topic: keyword,
            cluster: targetCluster,
            seoTitle: '',
            metaDescription: '',
            contentMarkdown: '',
            status: 'FAILED',
            failureReason: 'LLMRouter generation failed on all tiers',
          },
        });
        processedResults.push({ keyword, status: 'FAILED' });
        continue;
      }

      const seoTitle = keyword.length > 60
        ? keyword.substring(0, 57) + '...'
        : keyword.replace(/\b\w/g, c => c.toUpperCase());
      const metaDescription = generation.content.substring(0, 157).replace(/\n/g, ' ') + '...';

      const page = await prisma.pseoPage.upsert({
        where: { slug },
        update: {
          topic: keyword,
          cluster: targetCluster,
          seoTitle,
          metaDescription,
          contentMarkdown: generation.content,
          status: 'SUCCESS',
          failureReason: null,
        },
        create: {
          slug,
          topic: keyword,
          cluster: targetCluster,
          seoTitle,
          metaDescription,
          contentMarkdown: generation.content,
          status: 'SUCCESS',
          failureReason: null,
        },
      });

      processedResults.push({
        id: page.id,
        slug: page.slug,
        keyword,
        cluster: targetCluster,
        modelUsed: generation.modelUsed,
        fallbackTriggered: generation.fallbackTriggered,
        status: 'SUCCESS',
      });
    }

    // 5. Remaining queue lengths for telemetry
    const remainingInClusterQueue = await redis.llen(clusterQueueKey);
    const remainingInLegacyQueue = await redis.llen(legacyQueueKey);

    return NextResponse.json({
      status: 'Success',
      processedCount: processedResults.length,
      cluster: targetCluster,
      preferredModel,
      remainingInClusterQueue,
      remainingInLegacyQueue,
      results: processedResults,
    }, { status: 200 });

  } catch (error: any) {
    console.error('[PSEO Drip Cron Fatal Error]:', error);
    return NextResponse.json({
      error: 'Internal Server Error',
      message: error.message,
    }, { status: 500 });
  }
}
