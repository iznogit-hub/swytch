import { NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';
import { PrismaClient } from '@prisma/client/edge';
import { withAccelerate } from '@prisma/extension-accelerate';
import { z } from 'zod';

export const runtime = 'edge';

// Initialize Edge-optimized Prisma Client with Accelerate
const prisma = new PrismaClient().$extends(withAccelerate());

// Initialize Upstash Redis REST Client (Native Edge Support)
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const QUEUE_KEY = 'swytch:live_intent_queue';

// Strict validation for the JSON payload from the Python Daemon
const intentLeadSchema = z.object({
  source: z.string(),
  author_id: z.string(),
  text: z.string(),
  url: z.string(),
  intentScore: z.number().int(),
  topic: z.string(),
});

export async function GET(req: Request) {
  try {
    // 1. Security Check
    const authHeader = req.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET || 'swytch_cron_secret_dev'}`) {
      return new NextResponse(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // 2. Atomic Batch Retrieval (Instantly pulls up to 50 items, no blocking loops)
    // Note: Upstash Redis RPOP with count returns an array of elements. 
    // If the queue is empty, it returns null or empty array.
    const rawLeads: string[] | null = await redis.rpop(QUEUE_KEY, 50);

    if (!rawLeads || rawLeads.length === 0) {
      return new NextResponse(JSON.stringify({ message: 'Queue is empty. No leads processed.' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // 3. Validation & Mapping
    const validLeads = [];
    
    for (const item of rawLeads) {
      try {
        const parsed = typeof item === 'string' ? JSON.parse(item) : item; // Upstash might auto-parse
        const validated = intentLeadSchema.parse(parsed);
        
        validLeads.push({
          source: validated.source,
          authorId: validated.author_id,
          content: validated.text,
          postUrl: validated.url,
          intentScore: validated.intentScore,
          topic: validated.topic,
          status: 'UNPROCESSED',
        });
      } catch (validationError) {
        console.error('[Validation Error on Popped Lead]:', validationError, item);
        // We drop invalid leads to prevent poisoning the batch insert.
      }
    }

    if (validLeads.length === 0) {
      return new NextResponse(JSON.stringify({ message: 'Leads popped but all failed validation.' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // 4. Atomic Bulk Insert via Prisma Edge / Accelerate
    const insertResult = await prisma.liveIntentLead.createMany({
      data: validLeads,
      skipDuplicates: true, 
    });

    return new NextResponse(
      JSON.stringify({
        success: true,
        leadsProcessed: validLeads.length,
        leadsInserted: insertResult.count,
        message: `Batch successfully persisted to PostgreSQL for Swytch Orchestrator handoff.`,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );

  } catch (error: any) {
    console.error('[Process Intent API Error]:', error);
    return new NextResponse(
      JSON.stringify({ error: 'Failed to process intent batch', details: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
