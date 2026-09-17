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
    const { subreddit, topic, product } = await request.json();

    if (!subreddit || !topic || !product) {
      return NextResponse.json({ error: 'Subreddit, topic, and product are required.' }, { status: 400 });
    }

    const systemPrompt = `You are an expert growth hacker and Reddit power user.
Your goal is to generate 3 highly authentic, non-promotional-sounding Reddit comments that add immense value to a discussion while subtly plugging a product.
The comments MUST sound like a real human wrote them (use casual language, minor imperfections, and formatting like bolding or lists if appropriate).
DO NOT sound like a marketer or a bot. If you sound like a bot, the account will be banned.

Subreddit context: ${subreddit}
Discussion Topic: ${topic}
Product to subtlely plug: ${product}

Output the 3 comments clearly separated by "---".`;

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
          { role: 'user', content: `Please generate the 3 authentic Reddit replies.` }
        ],
        temperature: 0.8,
        max_tokens: 1000,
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

    return NextResponse.json({ success: true, replies: generatedText });
  } catch (error: any) {
    console.error('[Reddit Engine Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate replies via Llama 3.' },
      { status: 500 }
    );
  }
}
