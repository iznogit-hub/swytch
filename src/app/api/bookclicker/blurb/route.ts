import { NextRequest, NextResponse } from 'next/server';
import { GroqEngine } from '@/lib/groq-engine';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const { synopsis, genre, targetAudience } = await request.json();

    if (!synopsis) {
      return NextResponse.json({ error: 'Book synopsis is required.' }, { status: 400 });
    }

    const systemPrompt = `You are an expert Amazon Kindle (KDP) copywriter and marketer.
Your goal is to write a highly converting, SEO-optimized Amazon book description (blurb) using HTML formatting (<b>, <i>, <br>, <ul>, <li>, <h2>, <h3>).
The blurb should have a strong hook, engage the ${targetAudience || 'target audience'}, fit the ${genre || 'given'} genre, and end with a strong call to action to buy or read on Kindle Unlimited.`;

    const generatedBlurb = await GroqEngine.generateText(systemPrompt, `Please optimize this book synopsis into a high-converting Amazon blurb:\n\n${synopsis}`);

    return NextResponse.json({ success: true, blurb: generatedBlurb });
  } catch (error: any) {
    console.error('[BookClicker Blurb Groq Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate blurb via Groq API.' },
      { status: 500 }
    );
  }
}
