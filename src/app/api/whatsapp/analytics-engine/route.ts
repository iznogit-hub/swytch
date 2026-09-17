import { NextRequest, NextResponse } from 'next/server';
import { GroqEngine } from '@/lib/groq-engine';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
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

    const generatedText = await GroqEngine.generateText(systemPrompt, `Please analyze these WhatsApp broadcast metrics:\n\n${metricsData}`);

    return NextResponse.json({ success: true, analysis: generatedText });
  } catch (error: any) {
    console.error('[WhatsApp Analytics Groq Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to analyze metrics via Groq API.' },
      { status: 500 }
    );
  }
}
