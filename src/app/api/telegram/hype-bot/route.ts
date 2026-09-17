import { NextRequest, NextResponse } from 'next/server';
import { GroqEngine } from '@/lib/groq-engine';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const { context, tone } = await request.json();

    if (!context) {
      return NextResponse.json({ error: 'Project context is required.' }, { status: 400 });
    }

    const systemPrompt = `You are a legendary Web3 and Crypto Telegram Community Manager (a "Hype Bot"). 
Your goal is to generate engaging, viral, and hype-building messages for a Telegram community based on the provided project context.
Tone: ${tone || 'Extremely hyped, using rocket emojis, diamond hands, and bullish crypto slang.'}
Format: Return your response strictly formatted as 3 distinct Telegram messages. Do not use quotes. Use emojis. Separate each message with a blank line.`;

    const generatedText = await GroqEngine.generateText(systemPrompt, `Please generate 3 hype messages for Telegram based on this context:\n\n${context}`);

    // Attempt to split into an array if separated by newlines
    const messages = generatedText.split(/\n\s*\n/).filter((m: string) => m.trim().length > 0);

    return NextResponse.json({ success: true, messages });
  } catch (error: any) {
    console.error('[Telegram Groq Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate hype messages via Groq API.' },
      { status: 500 }
    );
  }
}
