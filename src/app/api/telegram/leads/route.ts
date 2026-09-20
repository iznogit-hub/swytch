import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const leads = await prisma.liveIntentLead.findMany({
      where: {
        source: 'telegram_direct'
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 50
    });

    return NextResponse.json({ success: true, leads });
  } catch (error: any) {
    console.error('[Fetch Telegram Leads Error]:', error);
    return NextResponse.json({ error: 'Failed to fetch telegram leads', details: error.message }, { status: 500 });
  }
}
