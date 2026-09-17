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
    const { topic, tone, targetAudience } = await request.json();

    if (!topic) {
      return NextResponse.json({ error: 'Newsletter topic is required.' }, { status: 400 });
    }

    const systemPrompt = `You are a professional email copywriter working for a high-profile author/creator.
Your goal is to write a highly engaging email newsletter designed to be sent via MailerLite.
Tone: ${tone || 'Engaging, authentic, and slightly witty.'}
Target Audience: ${targetAudience || 'Loyal readers and subscribers.'}
Format: Return the email with a catchy Subject Line on the first line (e.g. "Subject: ..."), followed by a blank line, and then the email body formatted cleanly. Do not include placeholder names if possible, just write naturally.`;

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama3-70b-8192',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Please draft an email newsletter about the following topic:\n\n${topic}` }
        ],
        temperature: 0.7,
        max_tokens: 1500,
      }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      throw new Error(`Groq API error: ${errorData?.error?.message || res.statusText}`);
    }

    const data = await res.json();
    const generatedEmail = data.choices?.[0]?.message?.content || null;

    if (!generatedEmail) {
      throw new Error('No response from Groq API.');
    }

    return NextResponse.json({ success: true, email: generatedEmail });
  } catch (error: any) {
    console.error('[MailerLite Groq Llama 3 Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate newsletter via Llama 3.' },
      { status: 500 }
    );
  }
}
