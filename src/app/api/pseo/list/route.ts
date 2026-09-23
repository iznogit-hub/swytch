import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { redis } from '@/lib/redis';

const prisma = new PrismaClient();

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const [pages, totalCount, blogCount, exploreCount, blogQueue, exploreQueue, legacyQueue, activeModel] = await Promise.all([
      prisma.pseoPage.findMany({
        orderBy: { createdAt: 'desc' },
        take: 100, // Limit to recent 100 for dashboard performance
        select: {
          id: true,
          slug: true,
          topic: true,
          seoTitle: true,
          cluster: true,
          status: true,
          failureReason: true,
          createdAt: true,
        }
      }),
      prisma.pseoPage.count(),
      prisma.pseoPage.count({ where: { cluster: 'blog' } }).catch(() => 0),
      prisma.pseoPage.count({ where: { cluster: 'explore' } }).catch(() => 0),
      redis.llen('os:pseo_keyword_queue_blog').catch(() => 0),
      redis.llen('os:pseo_keyword_queue_explore').catch(() => 0),
      redis.llen('os:pseo_keyword_queue').catch(() => 0),
      redis.get('os:pseo_model').catch(() => 'groq'),
    ]);

    const queueStats = {
      blogPending: Number(blogQueue) || 0,
      explorePending: Number(exploreQueue) || 0,
      legacyPending: Number(legacyQueue) || 0,
      totalPending: (Number(blogQueue) || 0) + (Number(exploreQueue) || 0) + (Number(legacyQueue) || 0),
      blogPublished: blogCount,
      explorePublished: exploreCount,
      activeModel: typeof activeModel === 'string' ? activeModel : 'groq',
    };

    return NextResponse.json({ pages, totalCount, queueStats }, { status: 200 });
  } catch (error: any) {
    console.error('[pSEO List Error]', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch pSEO pages' }, { status: 500 });
  }
}
