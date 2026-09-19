import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const completeSchema = z.object({
  leadId: z.string().uuid(),
  postedCommentUrl: z.string().optional(),
  status: z.enum(['POSTED', 'FAILED_PERMANENT', 'VERIFIED', 'SHADOWBANNED']),
  failureReason: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET || 'swytch_cron_secret_dev'}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { leadId, postedCommentUrl, status, failureReason } = completeSchema.parse(body);

    await prisma.liveIntentLead.update({
      where: { id: leadId },
      data: {
        status,
        postedCommentUrl,
        failureReason,
      }
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('[Outreach Complete Error]:', error);
    return NextResponse.json({ error: 'Failed to complete outreach', details: error.message }, { status: 500 });
  }
}
