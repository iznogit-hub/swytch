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
    const { synopsis } = await request.json();

    if (!synopsis) {
      return NextResponse.json({ error: 'Book synopsis is required.' }, { status: 400 });
    }

    const systemPrompt = `You are an expert Amazon Kindle (KDP) marketing strategist.
Your goal is to design a high-converting Amazon A+ Content layout based on the provided book synopsis.
Output your response as a valid JSON object matching this schema exactly:
{
  "modules": [
    {
      "moduleType": "Standard Image Header With Text",
      "imagePrompt": "A highly detailed Midjourney prompt to generate the hero image for this section.",
      "copyText": "The persuasive marketing copy that goes along with this module."
    },
    ...
  ]
}
Provide exactly 3 or 4 modules that flow logically for an Amazon book sales page. Do not include any other text outside the JSON block.`;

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
          { role: 'user', content: `Generate A+ content modules for this book:\n\n${synopsis}` }
        ],
        temperature: 0.7,
        max_tokens: 2000,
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
    console.error('[BookClicker A+ Generator Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate A+ content via Llama 3.' },
      { status: 500 }
    );
  }
}
