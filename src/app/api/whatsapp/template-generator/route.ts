import { NextRequest, NextResponse } from 'next/server';
import { GroqEngine } from '@/lib/groq-engine';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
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

    const generatedText = await GroqEngine.generateText(systemPrompt, `Please generate 3 WhatsApp templates for this goal: ${goal}`);

    const templates = generatedText.split(/\n\s*\n/).filter((t: string) => t.trim().length > 0 && !t.toLowerCase().includes('here are 3'));

    return NextResponse.json({ success: true, templates });
  } catch (error: any) {
    console.error('[WhatsApp Template Groq Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate templates via Groq API.' },
      { status: 500 }
    );
  }
}
