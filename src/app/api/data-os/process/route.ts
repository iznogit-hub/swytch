import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    const token = authHeader?.split(' ')[1];
    
    // Using the same INGESTION_TOKEN to secure this internal endpoint
    if (!token || token !== process.env.INGESTION_TOKEN) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { sourceUrl, extractedEntities, sentiment } = body;

    if (!sourceUrl || !extractedEntities || !sentiment) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Insert into Postgres
    const processedData = await prisma.processedData.create({
      data: {
        sourceUrl,
        extractedEntities, // Prisma handles JSON conversion automatically
        sentiment
      }
    });

    return NextResponse.json({ success: true, id: processedData.id }, { status: 201 });
  } catch (error: any) {
    console.error('[Data OS Processing API Error]', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
