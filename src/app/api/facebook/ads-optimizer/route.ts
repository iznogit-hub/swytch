import { NextRequest, NextResponse } from 'next/server';
import { GroqEngine } from '@/lib/groq-engine';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const { campaignData, goal } = await request.json();

    if (!campaignData) {
      return NextResponse.json({ error: 'Campaign data is required.' }, { status: 400 });
    }

    const systemPrompt = `You are a world-class Facebook Ads Media Buyer and ROAS optimization expert.
Your goal is to analyze the provided raw campaign metrics or ad set data and output clear, actionable recommendations.
Goal: ${goal || 'Maximize ROAS and scale winning ad sets while killing losers.'}
Format: Return a clean, Markdown-formatted analysis highlighting:
1. Executive Summary
2. Ad Sets to Kill (with reasoning)
3. Ad Sets to Scale (with budget increment advice)
4. Strategic tweaks (targeting, creative, copy)`;

    const generatedText = await GroqEngine.generateText(systemPrompt, `Please analyze these metrics:\n\n${campaignData}`);

    return NextResponse.json({ success: true, analysis: generatedText });
  } catch (error: any) {
    console.error('[Facebook Ads Groq Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to analyze ads via Groq API.' },
      { status: 500 }
    );
  }
}
