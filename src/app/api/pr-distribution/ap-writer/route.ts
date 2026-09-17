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
    const { facts, companyName } = await request.json();

    if (!facts || !companyName) {
      return NextResponse.json({ error: 'Company Name and Facts are required.' }, { status: 400 });
    }

    const systemPrompt = `You are an expert Public Relations Specialist and AP Style Writer.
The user will provide you with a company name and a set of raw facts about a product launch, milestone, or update.
Your goal is to write a highly professional, journalist-ready press release adhering strictly to AP Style guidelines.

The press release MUST include:
1. FOR IMMEDIATE RELEASE
2. A compelling Headline
3. A Dateline (e.g., CITY, State – Date)
4. An engaging Introduction/Lead Paragraph summarizing the "Who, What, When, Where, Why"
5. The Body Paragraphs expanding on the facts and including a fictional but professional quote from a key stakeholder
6. A Boilerplate (About ${companyName})
7. Media Contact Information (placeholder name, email, website)
8. End with ### (the traditional PR ending).

Output format: Clean Markdown. Do NOT include introductory conversational text like "Here is your press release".`;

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
          { role: 'user', content: `Company Name: ${companyName}\n\nFacts for the Press Release: ${facts}` }
        ],
        temperature: 0.6,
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

    return NextResponse.json({ success: true, pressRelease: generatedText });
  } catch (error: any) {
    console.error('[AP Writer Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate press release via Llama 3.' },
      { status: 500 }
    );
  }
}
