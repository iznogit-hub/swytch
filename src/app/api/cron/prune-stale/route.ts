import { NextResponse } from 'next/server';
import { verifyCronSecret } from '@/lib/cron-auth';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(req: Request) {
  return await handlePruning(req);
}

export async function GET(req: Request) {
  return await handlePruning(req);
}

async function handlePruning(req: Request) {
  try {
    if (!verifyCronSecret(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const fourteenDaysAgo = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);

    const result = await prisma.liveIntentLead.deleteMany({
      where: {
        status: { in: ['UNPROCESSED', 'FAILED_PERMANENT', 'SHADOWBANNED'] },
        createdAt: { lt: fourteenDaysAgo },
      },
    });

    return NextResponse.json({ success: true, prunedCount: result.count });
  } catch (error: any) {
    console.error('[Prune Stale DB Error]', error);
    return NextResponse.json(
      { success: false, error: 'Database pruning failed', details: error.message },
      { status: 500 }
    );
  }
}
