import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const GROQ_API_KEY = process.env.GROQ_API_KEY;

export async function POST(request: NextRequest) {
  if (!GROQ_API_KEY) {
    return NextResponse.json(
      { error: 'GROQ_API_KEY not configured. Please add it to your environment variables to use Llama 3.' },
      { status: 401 }
    );
  }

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

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama3-70b-8192',
        response_format: { type: "json_object" },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Analyze these reviews:\n\n${reviews}` }
        ],
        temperature: 0.3,
        max_tokens: 1000,
      }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      throw new Error(`Groq API error: ${errorData?.error?.message || res.statusText}`);
    }

    const data = await res.json();
    let content = data.choices?.[0]?.message?.content || null;

    if (!content) {
      throw new Error('No response from Groq API.');
    }

    let parsedResponse;
    try {
      parsedResponse = JSON.parse(content);
    } catch (e) {
      throw new Error('Failed to parse Groq API response as JSON.');
    }

    return NextResponse.json(parsedResponse);
  } catch (error: any) {
    console.error('[BookClicker Sentiment Matrix Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to analyze sentiment via Llama 3.' },
      { status: 500 }
    );
  }
}
