import { NextRequest, NextResponse } from 'next/server';
import { XAIEngine } from '@/lib/xai-engine';

export const dynamic = 'force-dynamic';
export const maxDuration = 300; // Allow longer execution for video polling

export async function POST(request: NextRequest) {
  try {
    const { niche, topic } = await request.json();

    if (!niche || !topic) {
      return NextResponse.json({ error: 'Niche and topic are required.' }, { status: 400 });
    }

    // 1. Generate the Viral Script (TTS)
    const scriptSystemPrompt = `You are an expert TikTok and Instagram Reels scriptwriter. 
Write a highly engaging, controversial, or extremely valuable 3-sentence script for a "Faceless Reel" based on the user's niche and topic. 
Only output the exact script to be spoken. No quotes, no intro, no instructions.`;
    
    const voiceoverScript = await XAIEngine.generateText(scriptSystemPrompt, `Niche: ${niche}\nTopic: ${topic}`);

    // 2. Generate the Video Prompt
    const videoPromptSystem = `You are a cinematic AI video director creating looping backgrounds for "Faceless Reels" on Instagram/TikTok. 
Create a highly visual, aesthetic, and descriptive 1-sentence prompt for an AI video generator. 
The video should represent the vibe of the niche. Make it cinematic and highly detailed.
Examples: "A luxury sports car driving through a neon city at night", "A cozy coffee shop desk with a glowing laptop and rain on the window".
Do not include text instructions or character speech, just the visual description.`;

    const videoPrompt = await XAIEngine.generateText(videoPromptSystem, `Niche: ${niche}\nTopic: ${topic}`);

    // 3. Kick off TTS and Video Generation concurrently
    const [audioBuffer, videoUrl] = await Promise.all([
      XAIEngine.generateSpeech(voiceoverScript, 'eve').catch(e => {
        console.error('[Faceless Reels] TTS Error', e);
        return null;
      }),
      XAIEngine.generateVideo(videoPrompt).catch(e => {
        console.error('[Faceless Reels] Video Error', e);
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
    console.error('[Faceless Reels Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate Faceless Reel via xAI.' },
      { status: 500 }
    );
  }
}
