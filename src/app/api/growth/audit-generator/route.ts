import { NextRequest, NextResponse } from 'next/server';
import { GroqEngine } from '@/lib/groq-engine';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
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

    const generatedText = await GroqEngine.generateText(systemPrompt, `Please generate the devastating audit report for ${url}.`);

    return NextResponse.json({ success: true, report: generatedText });
  } catch (error: any) {
    console.error('[Audit Generator Groq Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate audit report via Groq API.' },
      { status: 500 }
    );
  }
}
