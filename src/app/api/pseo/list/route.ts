import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const pages = await prisma.pseoPage.findMany({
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
    });

    const totalCount = await prisma.pseoPage.count();

    return NextResponse.json({ pages, totalCount }, { status: 200 });
  } catch (error: any) {
    console.error('[pSEO List Error]', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch pSEO pages' }, { status: 500 });
  }
}
