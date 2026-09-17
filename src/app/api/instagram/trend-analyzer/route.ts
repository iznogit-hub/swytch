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
          { role: 'user', content: `Please give me 5 trending Reels formats for the niche: ${niche}` }
        ],
        temperature: 0.7,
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
    console.error('[Instagram Trend Analyzer Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to analyze trends via Llama 3.' },
      { status: 500 }
    );
  }
}
