import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const LLAMA_API_URL = process.env.LLAMA_API_URL || 'https://api.llama-api.com/v1/chat/completions';
const LLAMA_API_KEY = process.env.LLAMA_API_KEY;

export async function POST(request: NextRequest) {
  if (!LLAMA_API_KEY) {
    return NextResponse.json(
      { error: 'LLAMA_API_KEY not configured. Please add it to your environment variables for live Llama 3 generation.' },
      { status: 401 }
    );
  }

  try {
    const { context, tone } = await request.json();

    if (!context) {
      return NextResponse.json({ error: 'Project context is required.' }, { status: 400 });
    }

    const systemPrompt = `You are a legendary Web3 and Crypto Telegram Community Manager (a "Hype Bot"). 
Your goal is to generate engaging, viral, and hype-building messages for a Telegram community based on the provided project context.
Tone: ${tone || 'Extremely hyped, using rocket emojis, diamond hands, and bullish crypto slang.'}
Format: Return your response strictly formatted as 3 distinct Telegram messages. Do not use quotes. Use emojis. Separate each message with a blank line.`;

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
          { role: 'user', content: `Please generate 3 hype messages for Telegram based on this context:\n\n${context}` }
        ],
        temperature: 0.8,
        max_tokens: 800,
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

    // Attempt to split into an array if separated by newlines
    const messages = generatedText.split(/\n\s*\n/).filter((m: string) => m.trim().length > 0);

    return NextResponse.json({ success: true, messages });
  } catch (error: any) {
    console.error('[Telegram Llama 3 Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate hype messages via Llama 3.' },
      { status: 500 }
    );
  }
}
