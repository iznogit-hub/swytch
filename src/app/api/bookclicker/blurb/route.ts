import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const LLAMA_API_URL = process.env.LLAMA_API_URL || 'https://api.llama-api.com/v1/chat/completions';
const LLAMA_API_KEY = process.env.LLAMA_API_KEY; // Must be provided in .env

export async function POST(request: NextRequest) {
  if (!LLAMA_API_KEY) {
    return NextResponse.json(
      { error: 'LLAMA_API_KEY not configured. Please add it to your environment variables for live Llama 3 generation.' },
      { status: 401 }
    );
  }

  try {
    const { synopsis, genre, targetAudience } = await request.json();

    if (!synopsis) {
      return NextResponse.json({ error: 'Book synopsis is required.' }, { status: 400 });
    }

    const systemPrompt = `You are an expert Amazon Kindle (KDP) copywriter and marketer.
Your goal is to write a highly converting, SEO-optimized Amazon book description (blurb) using HTML formatting (<b>, <i>, <br>, <ul>, <li>, <h2>, <h3>).
The blurb should have a strong hook, engage the ${targetAudience || 'target audience'}, fit the ${genre || 'given'} genre, and end with a strong call to action to buy or read on Kindle Unlimited.`;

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
          { role: 'user', content: `Please optimize this book synopsis into a high-converting Amazon blurb:\n\n${synopsis}` }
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
    const generatedBlurb = data.choices?.[0]?.message?.content || null;

    if (!generatedBlurb) {
      throw new Error('No response from Llama 3 API.');
    }

    return NextResponse.json({ success: true, blurb: generatedBlurb });
  } catch (error: any) {
    console.error('[BookClicker Llama 3 Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate blurb via Llama 3.' },
      { status: 500 }
    );
  }
}
