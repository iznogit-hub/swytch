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
    const body = await request.json();
    const messages = Array.isArray(body?.messages) ? body.messages : [];

    if (messages.length === 0) {
      return NextResponse.json({ results: [] }, { status: 200 });
    }

    const systemPrompt = `You are an AI assistant processing incoming social media messages (Facebook/Instagram).
Your task is to classify the intent of each message and extract any email addresses present.
The possible intents are: "ARC_REQUEST", "SUPPORT_QUESTION", "GENERAL_COMMENT", "SALES_INQUIRY".
Output your response as a valid JSON object matching this schema exactly:
{
  "results": [
    {
      "message": "original message text",
      "intent": "ARC_REQUEST",
      "extractedEmail": "email@example.com" // or null if none
    }
  ]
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
          { role: 'user', content: `Process these messages:\n${JSON.stringify(messages)}` }
        ],
        temperature: 0.1,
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

    return NextResponse.json(parsedResponse, { status: 200 });
  } catch (error: any) {
    console.error('[Intent Engine Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to process intent classification batch' },
      { status: 500 }
    );
  }
}
