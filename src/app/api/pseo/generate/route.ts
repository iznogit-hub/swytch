import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { Redis } from '@upstash/redis';
import { LLMRouter } from '@/lib/llm-router';

const prisma = new PrismaClient();
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

export const maxDuration = 60; // Allow Vercel to run this for up to 60s
export const dynamic = 'force-dynamic';

async function mineGoogleAutocomplete(seed: string): Promise<string[]> {
  try {
    const res = await fetch(`http://suggestqueries.google.com/complete/search?client=chrome&q=${encodeURIComponent(seed)}`);
    const data = await res.json();
    if (data.length > 1 && Array.isArray(data[1])) {
      return data[1];
    }
  } catch (e) {
    console.error('[Google Autocomplete Error]', e);
  }
  return [];
}

export async function POST(req: Request) {
  try {
    let reqBody: any = {};
    try {
      reqBody = await req.json();
    } catch {
      // Body is optional
    }

    // 1. Determine Model & Cluster
    let preferredModel: 'xai' | 'groq' = reqBody.model;
    if (!preferredModel || (preferredModel !== 'xai' && preferredModel !== 'groq')) {
      try {
        const storedModel = await redis.get<string>('os:pseo_model');
        preferredModel = storedModel === 'xai' ? 'xai' : 'groq';
      } catch {
        preferredModel = 'groq';
      }
    }

    const cluster: string = reqBody.cluster || 'blog';
    const batchSize = Math.min(Math.max(Number(reqBody.batchSize) || 2, 1), 5);

    // 2. Fetch keywords from Redis queues if available
    const keywords: string[] = [];
    const clusterQueueKey = `os:pseo_keyword_queue_${cluster}`;
    const legacyQueueKey = 'os:pseo_keyword_queue';

    try {
      for (let i = 0; i < batchSize; i++) {
        const item = await redis.rpop<string>(clusterQueueKey);
        if (item) {
          keywords.push(item);
        } else {
          break;
        }
      }

      if (keywords.length < batchSize) {
        const needed = batchSize - keywords.length;
        for (let i = 0; i < needed; i++) {
          const item = await redis.rpop<string>(legacyQueueKey);
          if (item) {
            keywords.push(item);
          } else {
            break;
          }
        }
      }
    } catch (redisErr) {
      console.warn('[Redis Queue Pop Warning]', redisErr);
    }

    // 3. Fallback to native Autocomplete mining if queues were empty
    if (keywords.length === 0) {
      const mined = await mineGoogleAutocomplete(cluster === 'blog' ? 'tarot reading meaning' : 'tarot card');
      if (mined.length > 0) {
        keywords.push(...mined.slice(0, batchSize));
      }
    }

    if (keywords.length === 0) {
      return NextResponse.json({
        success: false,
        error: 'No keywords available in Redis queues and autocomplete returned empty.'
      }, { status: 400 });
    }

    const results = [];

    // 4. Generate and Save using LLMRouter with failover
    for (const keyword of keywords) {
      const generation = await LLMRouter.generateArticle({
        topic: keyword,
        cluster,
        preferredModel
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
            cluster,
            status: 'FAILED',
            failureReason: `Failed to generate content via LLMRouter (${preferredModel})`
          },
          create: {
            slug,
            topic: keyword,
            cluster,
            seoTitle: '',
            metaDescription: '',
            contentMarkdown: '',
            status: 'FAILED',
            failureReason: `Failed to generate content via LLMRouter (${preferredModel})`
          },
        });
        results.push({ keyword, status: 'failed', reason: `Failed via LLMRouter` });
        continue;
      }

      const seoTitle = keyword.length > 60 
        ? keyword.substring(0, 57) + '...' 
        : keyword.replace(/\b\w/g, c => c.toUpperCase());
      const metaDescription = generation.content.substring(0, 157).replace(/\n/g, ' ') + '...';

      const newPage = await prisma.pseoPage.upsert({
        where: { slug },
        update: {
          topic: keyword,
          cluster,
          seoTitle,
          metaDescription,
          contentMarkdown: generation.content,
          status: 'SUCCESS',
          failureReason: null
        },
        create: {
          slug,
          topic: keyword,
          cluster,
          seoTitle,
          metaDescription,
          contentMarkdown: generation.content,
          status: 'SUCCESS',
          failureReason: null
        },
      });

      results.push({ 
        keyword, 
        status: 'success', 
        id: newPage.id, 
        slug, 
        cluster, 
        modelUsed: generation.modelUsed,
        fallbackTriggered: generation.fallbackTriggered
      });
    }

    return NextResponse.json({ 
      success: true, 
      cluster, 
      processed: results 
    });
  } catch (error: any) {
    console.error('[Native PSEO Generation Error]:', error);
    return NextResponse.json({ 
      error: 'Failed to run native pSEO miner', 
      details: error.message 
    }, { status: 500 });
  }
}
