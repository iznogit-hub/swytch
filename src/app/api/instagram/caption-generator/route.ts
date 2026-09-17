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
    const { mediaDescription, tone } = await request.json();

    if (!mediaDescription) {
      return NextResponse.json({ error: 'Media description is required.' }, { status: 400 });
    }

    const systemPrompt = `You are an expert Instagram copywriter and social media strategist.
Your goal is to generate 3 distinct, highly engaging, and viral-optimized Instagram captions based on the provided media description and tone.
Include appropriate emojis and a cluster of exactly 10 highly-relevant hashtags at the end of each caption.
Format: Separate each caption with a double newline. Do not number them or use quotes.`;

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
          { role: 'user', content: `Please generate 3 Instagram captions for the following media.\nDescription: ${mediaDescription}\nTone: ${tone || 'Engaging and conversational'}` }
        ],
        temperature: 0.8,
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

    const captions = generatedText.split(/\n\s*\n/).filter((c: string) => c.trim().length > 0 && !c.toLowerCase().includes('here are 3'));

    return NextResponse.json({ success: true, captions });
  } catch (error: any) {
    console.error('[Instagram Caption Generator Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate captions via Llama 3.' },
      { status: 500 }
    );
  }
}
