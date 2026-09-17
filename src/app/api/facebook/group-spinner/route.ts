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
    const { basePost, variantCount } = await request.json();

    if (!basePost) {
      return NextResponse.json({ error: 'Base post content is required.' }, { status: 400 });
    }

    const count = parseInt(variantCount, 10) || 5;

    const systemPrompt = `You are an expert organic Facebook marketer. 
Your goal is to rewrite a given Facebook post into ${count} distinct, natural-sounding variants to bypass Facebook's duplicate content spam filters across multiple groups.
Format: Return exactly ${count} variants. Separate each variant with a double newline (e.g. Variant 1 \\n\\n Variant 2). Do not number them or use quotes. Keep the core call-to-action intact but change the hook, tone, and emojis completely for each.`;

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
          { role: 'user', content: `Please spin this post into ${count} variants:\n\n${basePost}` }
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

    const variants = generatedText.split(/\n\s*\n/).filter((v: string) => v.trim().length > 0);

    return NextResponse.json({ success: true, variants });
  } catch (error: any) {
    console.error('[Facebook Llama 3 Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate spun posts via Llama 3.' },
      { status: 500 }
    );
  }
}
