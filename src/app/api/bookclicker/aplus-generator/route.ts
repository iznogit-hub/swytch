import { NextRequest, NextResponse } from 'next/server';
import { XAIEngine } from '@/lib/xai-engine';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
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
      "imagePrompt": "A highly detailed image generation prompt for this section. Must be extremely descriptive.",
      "copyText": "The persuasive marketing copy that goes along with this module."
    }
  ]
}
Provide exactly 3 or 4 modules that flow logically for an Amazon book sales page. Do not include any other text outside the JSON block.`;

    const parsedResponse = await XAIEngine.generateTextJSON(
      systemPrompt, 
      `Generate A+ content modules for this book:\n\n${synopsis}`
    );

    // Now, for each module, actually generate the image using Grok!
    if (parsedResponse.modules && Array.isArray(parsedResponse.modules)) {
      for (const mod of parsedResponse.modules) {
        if (mod.imagePrompt) {
          try {
            mod.generatedImageUrl = await XAIEngine.generateImage(mod.imagePrompt);
          } catch (e) {
            console.error('[A+ Gen] Failed to generate image for module', e);
            mod.generatedImageUrl = null;
          }
        }
      }
    }

    return NextResponse.json(parsedResponse);
  } catch (error: any) {
    console.error('[BookClicker A+ Generator Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate A+ content via xAI.' },
      { status: 500 }
    );
  }
}
