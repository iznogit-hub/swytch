import { NextRequest, NextResponse } from 'next/server';
import { GroqEngine } from '@/lib/groq-engine';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const { reviews } = await request.json();

    if (!reviews) {
      return NextResponse.json({ error: 'Reviews content is required.' }, { status: 400 });
    }

    const systemPrompt = `You are an expert Amazon Reader Sentiment Analyst.
Analyze the following book reviews and categorize the overall sentiment, score, themes, and specific feedback.
Output your response as a valid JSON object matching this schema exactly:
{
  "overallSentiment": "Overwhelmingly Positive" | "Mixed" | "Negative" | etc,
  "score": 85, // Number out of 100 representing reader satisfaction
  "themes": ["Found Family", "Enemies to Lovers", "Slow Pacing"], // 3-5 main themes/tropes mentioned
  "positiveTropes": ["List of 2-3 specific things readers loved"],
  "negativeIssues": ["List of 2-3 specific complaints or constructive criticisms"]
}
Do not include any other text outside the JSON block.`;

    const generatedText = await GroqEngine.generateText(systemPrompt, `Analyze these reviews:\n\n${reviews}`);

    let parsedResponse;
    try {
      parsedResponse = JSON.parse(generatedText);
    } catch (e) {
      throw new Error('Failed to parse Groq API response as JSON.');
    }

    return NextResponse.json(parsedResponse);
  } catch (error: any) {
    console.error('[BookClicker Sentiment Matrix Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to analyze sentiment via Groq API.' },
      { status: 500 }
    );
  }
}
