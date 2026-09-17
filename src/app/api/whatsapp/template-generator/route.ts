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
    const { goal, variablesCount } = await request.json();

    if (!goal) {
      return NextResponse.json({ error: 'Marketing goal is required.' }, { status: 400 });
    }

    const count = parseInt(variablesCount, 10) || 0;
    const variableInstruction = count > 0 
      ? `You MUST include exactly ${count} variables in each template using double curly braces, like {{1}}, {{2}}, etc. Example: "Hi {{1}}, your order {{2}} is ready."` 
      : `Do NOT use any variables like {{1}} in the templates.`;

    const systemPrompt = `You are a WhatsApp Business API Template Specialist.
Your goal is to write 3 distinct, high-converting WhatsApp marketing broadcast templates based on the user's goal.
Rules:
1. Templates must be compliant with Meta's strict promotional guidelines (no overly spammy language).
2. ${variableInstruction}
3. Keep it punchy, conversational, and use appropriate emojis.
4. Separate each of the 3 templates with a double newline. Do not number them or use quotes.`;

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
          { role: 'user', content: `Please generate 3 WhatsApp templates for this goal: ${goal}` }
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

    const templates = generatedText.split(/\n\s*\n/).filter((t: string) => t.trim().length > 0 && !t.toLowerCase().includes('here are 3'));

    return NextResponse.json({ success: true, templates });
  } catch (error: any) {
    console.error('[WhatsApp Template Generator Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate templates via Llama 3.' },
      { status: 500 }
    );
  }
}
