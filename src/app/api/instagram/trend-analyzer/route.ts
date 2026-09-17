import { NextRequest, NextResponse } from 'next/server';
import { GroqEngine } from '@/lib/groq-engine';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const { niche } = await request.json();

    if (!niche) {
      return NextResponse.json({ error: 'Niche/Topic is required.' }, { status: 400 });
    }

    const systemPrompt = `You are a viral Instagram Reels strategist and trend analyst.
Your goal is to provide exactly 5 trending Reels formats/hooks based on the user's specified niche.
For each trend, provide:
- The Hook (text on screen)
- The Audio Vibe (e.g. Trending Lo-Fi, Fast-paced transition beat)
- The Visual Format (e.g. POV, Hyperlapse, Direct to camera)
Format: Output as clean Markdown.`;

    const generatedText = await GroqEngine.generateText(systemPrompt, `Please give me 5 trending Reels formats for the niche: ${niche}`);

    return NextResponse.json({ success: true, analysis: generatedText });
  } catch (error: any) {
    console.error('[Instagram Trend Analyzer Groq Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to analyze trends via Groq API.' },
      { status: 500 }
    );
  }
}
