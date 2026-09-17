import { NextRequest, NextResponse } from 'next/server';
import { GroqEngine } from '@/lib/groq-engine';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const { niche } = await request.json();

    if (!niche) {
      return NextResponse.json({ error: 'Niche/Topic is required.' }, { status: 400 });
    }

    const systemPrompt = `You are an expert SEO Strategist and Content Planner.
The user will provide a specific niche or target audience.
Your goal is to generate a comprehensive 4-week SEO blog content calendar designed to build topical authority and drive organic traffic.

Format your response exactly as a Markdown table with the following columns:
| Week | Blog Title (Engaging & Clickable) | Target Long-Tail Keyword | Meta Description (Max 160 chars) |

Ensure you provide exactly 4 rows of data (one for each week). Do not include any extra conversational text outside of the table.`;

    const generatedText = await GroqEngine.generateText(systemPrompt, `Please generate a 4-week SEO content plan for this niche: ${niche}`);

    return NextResponse.json({ success: true, planner: generatedText });
  } catch (error: any) {
    console.error('[SEO Planner Groq Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate SEO plan via Groq API.' },
      { status: 500 }
    );
  }
}
