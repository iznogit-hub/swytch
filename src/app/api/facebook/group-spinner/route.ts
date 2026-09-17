import { NextRequest, NextResponse } from 'next/server';
import { GroqEngine } from '@/lib/groq-engine';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const { basePost, variantCount } = await request.json();

    if (!basePost) {
      return NextResponse.json({ error: 'Base post content is required.' }, { status: 400 });
    }

    const count = parseInt(variantCount, 10) || 5;

    const systemPrompt = `You are an expert organic Facebook marketer. 
Your goal is to rewrite a given Facebook post into ${count} distinct, natural-sounding variants to bypass Facebook's duplicate content spam filters across multiple groups.
Format: Return exactly ${count} variants. Separate each variant with a double newline (e.g. Variant 1 \\n\\n Variant 2). Do not number them or use quotes. Keep the core call-to-action intact but change the hook, tone, and emojis completely for each.`;

    const generatedText = await GroqEngine.generateText(systemPrompt, `Please spin this post into ${count} variants:\n\n${basePost}`);

    const variants = generatedText.split(/\n\s*\n/).filter((v: string) => v.trim().length > 0);

    return NextResponse.json({ success: true, variants });
  } catch (error: any) {
    console.error('[Facebook Groq Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate spun posts via Groq API.' },
      { status: 500 }
    );
  }
}
