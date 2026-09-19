import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { Redis } from '@upstash/redis';
import { z } from 'zod';

const prisma = new PrismaClient();

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const approveSchema = z.object({
  leadId: z.string().uuid(),
  draftReply: z.string().min(10),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { leadId, draftReply } = approveSchema.parse(body);

    const lead = await prisma.liveIntentLead.findUnique({ where: { id: leadId } });
    if (!lead || lead.status !== 'DRAFTED') {
      return NextResponse.json({ error: 'Lead not found or already processed.' }, { status: 400 });
    }

    // 1. Update Database
    await prisma.liveIntentLead.update({
      where: { id: leadId },
      data: {
        draftReply,
        status: 'QUEUED',
      }
    });

    // 2. Push to Upstash Execution Queue
    const payload = {
      leadId: lead.id,
      postUrl: lead.postUrl,
      draftReply: draftReply,
      source: lead.source
    };

    await redis.lpush('swytch:execution_queue', JSON.stringify(payload));

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('[Approve Outreach Error]:', error);
    return NextResponse.json({ error: 'Failed to approve lead', details: error.message }, { status: 500 });
  }
}
