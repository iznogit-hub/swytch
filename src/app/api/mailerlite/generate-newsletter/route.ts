import { NextRequest, NextResponse } from 'next/server';
import { XAIEngine } from '@/lib/xai-engine';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const { topic, tone, targetAudience, includeHeroImage = true, includeAudio = false } = await request.json();

    if (!topic) {
      return NextResponse.json({ error: 'Newsletter topic is required.' }, { status: 400 });
    }

    const systemPrompt = `You are a professional email copywriter working for a high-profile author/creator.
Your goal is to write a highly engaging email newsletter designed to be sent via MailerLite.
Tone: ${tone || 'Engaging, authentic, and slightly witty.'}
Target Audience: ${targetAudience || 'Loyal readers and subscribers.'}
Format: Return the email with a catchy Subject Line on the first line (e.g. "Subject: ..."), followed by a blank line, and then the email body formatted cleanly. Do not include placeholder names if possible, just write naturally.`;

    const generatedEmail = await XAIEngine.generateText(systemPrompt, `Please draft an email newsletter about the following topic:\n\n${topic}`);

    let heroImageUrl = null;
    let audioBase64 = null;

    if (includeHeroImage) {
      const imagePrompt = `A beautiful, cinematic banner image suitable for an email newsletter header about: ${topic}. Highly aesthetic, modern style.`;
      try {
        heroImageUrl = await XAIEngine.generateImage(imagePrompt);
      } catch (e) {
        console.error('[Newsletter] Failed to generate hero image', e);
      }
    }

    if (includeAudio) {
      try {
        // Strip out the "Subject: " line and generate speech
        const speechText = generatedEmail.replace(/^Subject:.*$/m, '').trim();
        const audioBuffer = await XAIEngine.generateSpeech(speechText, 'eve');
        audioBase64 = `data:audio/mp3;base64,${audioBuffer.toString('base64')}`;
      } catch (e) {
        console.error('[Newsletter] Failed to generate TTS audio', e);
      }
    }

    return NextResponse.json({ 
      success: true, 
      email: generatedEmail,
      heroImageUrl,
      audioBase64
    });
  } catch (error: any) {
    console.error('[MailerLite xAI Gen Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate newsletter via xAI.' },
      { status: 500 }
    );
  }
}
