import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const prisma = new PrismaClient();

export async function GET() {
  try {
    const [leads, processedData] = await Promise.all([
      prisma.liveIntentLead.findMany({
        orderBy: { createdAt: 'desc' },
        take: 20,
      }),
      prisma.processedData.findMany({
        orderBy: { createdAt: 'desc' },
        take: 20,
      })
    ]);

    return NextResponse.json({ leads, processedData }, { status: 200 });
  } catch (error) {
    console.error('[API Leads Error]', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
