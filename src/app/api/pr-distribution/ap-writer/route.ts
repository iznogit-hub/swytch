import { NextRequest, NextResponse } from 'next/server';
import { GroqEngine } from '@/lib/groq-engine';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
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

    const generatedText = await GroqEngine.generateText(systemPrompt, `Company Name: ${companyName}\n\nFacts for the Press Release: ${facts}`);

    return NextResponse.json({ success: true, pressRelease: generatedText });
  } catch (error: any) {
    console.error('[AP Writer Groq Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate press release via Groq API.' },
      { status: 500 }
    );
  }
}
