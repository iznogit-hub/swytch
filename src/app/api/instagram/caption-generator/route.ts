import { NextRequest, NextResponse } from 'next/server';
import { GroqEngine } from '@/lib/groq-engine';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const { mediaDescription, tone } = await request.json();

    if (!mediaDescription) {
      return NextResponse.json({ error: 'Media description is required.' }, { status: 400 });
    }

    const systemPrompt = `You are an expert Instagram copywriter and social media strategist.
Your goal is to generate 3 distinct, highly engaging, and viral-optimized Instagram captions based on the provided media description and tone.
Include appropriate emojis and a cluster of exactly 10 highly-relevant hashtags at the end of each caption.
Format: Separate each caption with a double newline. Do not number them or use quotes.`;

    const generatedText = await GroqEngine.generateText(systemPrompt, `Please generate 3 Instagram captions for the following media.\nDescription: ${mediaDescription}\nTone: ${tone || 'Engaging and conversational'}`);

    const captions = generatedText.split(/\n\s*\n/).filter((c: string) => c.trim().length > 0 && !c.toLowerCase().includes('here are 3'));

    return NextResponse.json({ success: true, captions });
  } catch (error: any) {
    console.error('[Instagram Caption Groq Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate captions via Groq API.' },
      { status: 500 }
    );
  }
}
