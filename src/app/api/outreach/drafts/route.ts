import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const drafts = await prisma.liveIntentLead.findMany({
      where: {
        status: 'DRAFTED',
        draftReply: {
          not: null
        }
      },
      orderBy: {
        intentScore: 'desc'
      },
      take: 50
    });

    return NextResponse.json({ success: true, drafts });
  } catch (error: any) {
    console.error('[Fetch Drafts Error]:', error);
    return NextResponse.json({ error: 'Failed to fetch drafts', details: error.message }, { status: 500 });
  }
}
