import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const ingestionSchema = z.object({
  slug: z.string().min(3),
  topic: z.string().min(3),
  seoTitle: z.string().max(60),
  metaDescription: z.string().max(160),
  contentMarkdown: z.string().min(50),
});

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET || 'swytch_cron_secret_dev'}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const parsedData = ingestionSchema.parse(body);

    const newPage = await prisma.pseoPage.upsert({
      where: { slug: parsedData.slug },
      update: {
        topic: parsedData.topic,
        seoTitle: parsedData.seoTitle,
        metaDescription: parsedData.metaDescription,
        contentMarkdown: parsedData.contentMarkdown,
      },
      create: {
        slug: parsedData.slug,
        topic: parsedData.topic,
        seoTitle: parsedData.seoTitle,
        metaDescription: parsedData.metaDescription,
        contentMarkdown: parsedData.contentMarkdown,
      },
    });

    return NextResponse.json({ success: true, pageId: newPage.id }, { status: 201 });
  } catch (error: any) {
    console.error('[PSEO Ingest Error]:', error);
    return NextResponse.json(
      { error: 'Failed to ingest pSEO data', details: error.message },
      { status: 500 }
    );
  }
}
