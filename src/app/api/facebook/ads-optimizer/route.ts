import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const LLAMA_API_URL = process.env.LLAMA_API_URL || 'https://api.llama-api.com/v1/chat/completions';
const LLAMA_API_KEY = process.env.LLAMA_API_KEY;

export async function POST(request: NextRequest) {
  if (!LLAMA_API_KEY) {
    return NextResponse.json(
      { error: 'LLAMA_API_KEY not configured. Please add it to your environment variables.' },
      { status: 401 }
    );
  }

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

    const res = await fetch(LLAMA_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${LLAMA_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama3-70b',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Please analyze these metrics:\n\n${campaignData}` }
        ],
        temperature: 0.3,
        max_tokens: 1500,
      }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      throw new Error(`Llama 3 API error: ${errorData?.message || res.statusText}`);
    }

    const data = await res.json();
    const generatedText = data.choices?.[0]?.message?.content || null;

    if (!generatedText) {
      throw new Error('No response from Llama 3 API.');
    }

    return NextResponse.json({ success: true, analysis: generatedText });
  } catch (error: any) {
    console.error('[Facebook Ads Llama 3 Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to analyze ads via Llama 3.' },
      { status: 500 }
    );
  }
}
