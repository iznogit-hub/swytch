import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { Redis } from '@upstash/redis';

const prisma = new PrismaClient();
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    const token = authHeader?.split(' ')[1];
    
    // Using the same INGESTION_TOKEN to secure this internal endpoint
    if (!token || token !== process.env.INGESTION_TOKEN) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { sourceUrl, extractedEntities, sentiment, suggestedTopics } = body;

    if (!sourceUrl || !extractedEntities || !sentiment) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // 1. Insert into Postgres
    const processedData = await prisma.processedData.create({
      data: {
        sourceUrl,
        extractedEntities,
        sentiment,
      },
    });

    // 2. Data OS -> pSEO Auto-Seeding Bridge (Option 2)
    // Gather potential keywords from suggestedTopics and extractedEntities
    let autoSeededCount = 0;
    const candidateTopics: string[] = [];

    if (Array.isArray(suggestedTopics)) {
      for (const t of suggestedTopics) {
        if (typeof t === 'string' && t.trim().length >= 8 && t.trim().length <= 90 && !t.includes('http')) {
          candidateTopics.push(t.trim());
        }
      }
    }

    // Also inspect entities for tarot/spiritual/question patterns
    if (Array.isArray(extractedEntities)) {
      for (const entity of extractedEntities) {
        if (typeof entity === 'string') {
          const cleaned = entity.trim();
          if (
            cleaned.length >= 8 && 
            cleaned.length <= 80 && 
            !candidateTopics.includes(cleaned) &&
            !cleaned.includes('http') &&
            (cleaned.toLowerCase().includes('tarot') || cleaned.toLowerCase().includes('meaning') || cleaned.toLowerCase().includes('spread') || cleaned.toLowerCase().includes('reading'))
          ) {
            candidateTopics.push(cleaned);
          }
        }
      }
    }

    if (candidateTopics.length > 0) {
      try {
        await redis.lpush('os:pseo_keyword_queue_blog', ...candidateTopics);
        autoSeededCount = candidateTopics.length;
        console.log(`[Data OS -> pSEO Bridge] Auto-seeded ${autoSeededCount} topics into os:pseo_keyword_queue_blog:`, candidateTopics);
      } catch (redisErr) {
        console.warn('[Data OS -> pSEO Bridge Warning] Could not push to Redis queue:', redisErr);
      }
    }

    return NextResponse.json({ 
      success: true, 
      id: processedData.id,
      autoSeededCount,
      autoSeededTopics: candidateTopics,
    }, { status: 201 });
  } catch (error: any) {
    console.error('[Data OS Processing API Error]', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
