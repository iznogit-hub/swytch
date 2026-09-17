import { NextRequest, NextResponse } from 'next/server';
import { XAIEngine } from '@/lib/xai-engine';

export const dynamic = 'force-dynamic';
export const maxDuration = 300; // Allow longer execution for video polling

export async function POST(request: NextRequest) {
  try {
    const { title, synopsis } = await request.json();

    if (!title || !synopsis) {
      return NextResponse.json({ error: 'Book title and synopsis are required.' }, { status: 400 });
    }

    // 1. Generate the Hook Script (TTS)
    const scriptSystemPrompt = `You are an expert movie trailer scriptwriter. 
Write a highly suspenseful or captivating 2-sentence voiceover script for a book trailer based on the synopsis provided. 
Only output the script, no quotes, no instructions.`;
    
    const voiceoverScript = await XAIEngine.generateText(scriptSystemPrompt, `Title: ${title}\nSynopsis: ${synopsis}`);

    // 2. Generate the Video Prompt
    const videoPromptSystem = `You are a cinematic AI video director. 
Create a highly visual, aesthetic, and descriptive 1-sentence prompt for an AI video generator. 
The video should represent the mood and setting of the provided book synopsis.
Make it cinematic, e.g., "A glowing crystal-powered rocket launching from Mars in 4k highly detailed cinematic lighting".
Do not include text instructions, just the visual description.`;

    const videoPrompt = await XAIEngine.generateText(videoPromptSystem, `Title: ${title}\nSynopsis: ${synopsis}`);

    // 3. Kick off TTS and Video Generation concurrently
    const [audioBuffer, videoUrl] = await Promise.all([
      XAIEngine.generateSpeech(voiceoverScript, 'eve').catch(e => {
        console.error('[Trailer] TTS Error', e);
        return null;
      }),
      XAIEngine.generateVideo(videoPrompt).catch(e => {
        console.error('[Trailer] Video Error', e);
        return null;
      })
    ]);

    let audioBase64 = null;
    if (audioBuffer) {
      audioBase64 = `data:audio/mp3;base64,${audioBuffer.toString('base64')}`;
    }

    return NextResponse.json({
      success: true,
      script: voiceoverScript,
      videoPrompt,
      videoUrl,
      audioBase64
    });

  } catch (error: any) {
    console.error('[Book Trailer Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate Book Trailer via xAI.' },
      { status: 500 }
    );
  }
}
