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
    const { url, niche } = await request.json();

    if (!url || !niche) {
      return NextResponse.json({ error: 'URL and niche are required.' }, { status: 400 });
    }

    const systemPrompt = `You are a ruthless but professional Technical SEO and CRO Auditor.
Your goal is to generate a structured, highly critical 3-part audit report for a prospect's website. This report will be used as a lead magnet in a cold email to sell our agency services.

The report MUST include:
1. Executive Summary (Highlighting critical revenue leaks)
2. Technical SEO Bottlenecks (e.g. missing canonicals, slow LCP, keyword cannibalization)
3. Conversion Rate Optimization (CRO) flaws (e.g. friction in the funnel, poor CTA contrast)
4. Recommended Action Plan (How we would fix it in 30 days)

Target URL: ${url}
Niche: ${niche}

Output the report in clean Markdown. Be specific to the niche provided. Sound extremely authoritative.`;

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
          { role: 'user', content: `Please generate the devastating audit report for ${url}.` }
        ],
        temperature: 0.7,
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

    return NextResponse.json({ success: true, report: generatedText });
  } catch (error: any) {
    console.error('[Audit Generator Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate audit report via Llama 3.' },
      { status: 500 }
    );
  }
}
