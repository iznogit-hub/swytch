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
    const { metricsData } = await request.json();

    if (!metricsData) {
      return NextResponse.json({ error: 'Metrics data is required.' }, { status: 400 });
    }

    const systemPrompt = `You are an expert WhatsApp Marketing Data Analyst.
The user will provide raw delivery metrics from their WhatsApp Business API broadcasts (e.g., Sent, Delivered, Read, Failed).
Your goal is to output a clear, actionable analysis of their campaign health.
Format: Return a clean, Markdown-formatted report highlighting:
1. Overview & Health Score
2. Bottleneck Analysis (e.g., high sent vs low delivered = bad numbers; high delivered vs low read = bad copy/timing)
3. Actionable Recommendations for the next broadcast.`;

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
          { role: 'user', content: `Please analyze these WhatsApp broadcast metrics:\n\n${metricsData}` }
        ],
        temperature: 0.3,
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

    return NextResponse.json({ success: true, analysis: generatedText });
  } catch (error: any) {
    console.error('[WhatsApp Analytics Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to analyze metrics via Llama 3.' },
      { status: 500 }
    );
  }
}
