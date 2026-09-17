import { NextRequest, NextResponse } from 'next/server';
import { GroqEngine } from '@/lib/groq-engine';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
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

    const generatedText = await GroqEngine.generateText(systemPrompt, `Please generate the 3 authentic Reddit replies.`);

    return NextResponse.json({ success: true, replies: generatedText });
  } catch (error: any) {
    console.error('[Reddit Engine Groq Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate replies via Groq API.' },
      { status: 500 }
    );
  }
}
