import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { generateText } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';

const prisma = new PrismaClient();
const xai = createOpenAI({
  apiKey: process.env.XAI_API_KEY,
  baseURL: 'https://api.x.ai/v1',
});

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET || 'swytch_cron_secret_dev'}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const recentPages = await prisma.pseoPage.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' }
    });

    if (recentPages.length === 0) {
      return NextResponse.json({ message: 'No new articles to summarize.' });
    }

    const summaries = recentPages.map(p => `- ${p.seoTitle} (URL: https://loyalties.space/explore/${p.slug})`).join('\n');

    const prompt = `Act as an expert PR writer. Write a 300-word Press Release summarizing these newly published tarot and esoteric insights. 
Inject direct HTML href backlinks to these URLs. 

Articles:
${summaries}

Output raw HTML suitable for a PR distribution network.`;

    const { text } = await generateText({
      model: xai('grok-beta') as any,
      prompt,
      temperature: 0.7,
    });

    // In a real scenario, this would be pushed to a PR distribution API
    // For now, we return it in the cron response
    console.log("[PR Generated]:", text);

    return NextResponse.json({ success: true, prContent: text });
  } catch (error: any) {
    console.error('[PR Generator Error]:', error);
    return NextResponse.json({ error: 'Failed to generate PR', details: error.message }, { status: 500 });
  }
}
