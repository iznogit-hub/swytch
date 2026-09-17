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
          { role: 'user', content: `Please generate a 4-week SEO content plan for this niche: ${niche}` }
        ],
        temperature: 0.6,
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

    return NextResponse.json({ success: true, planner: generatedText });
  } catch (error: any) {
    console.error('[SEO Planner Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate SEO plan via Llama 3.' },
      { status: 500 }
    );
  }
}
