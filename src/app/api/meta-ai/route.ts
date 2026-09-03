import { NextRequest, NextResponse } from 'next/server';
import { metaAI } from '@/lib/meta-ai';

export async function POST(req: NextRequest) {
  try {
    // Enforce live LLAMA_API_KEY configuration - Zero-Mock live cutover
    if (!process.env.LLAMA_API_KEY || process.env.LLAMA_API_KEY.includes('mock')) {
      return NextResponse.json(
        {
          success: false,
          error: 'CRITICAL: LLAMA_API_KEY environment variable is missing or unconfigured. Live Meta AI / Llama 3 generation requires a production API key.',
        },
        { status: 500 }
      );
    }

    const body = await req.json();

    // Standalone Webhook Bridge: accepts { sender_id, message } and returns { reply }
    if (body.sender_id && body.message) {
      const reply = await metaAI.metaAIReplyInDM(
        body.message,
        body.knowledgeBaseUrl || 'https://shiningtarot.com/faq'
      );
      return NextResponse.json({ reply, sender_id: body.sender_id }, { status: 200 });
    }

    const { action, payload } = body;

    switch (action) {
      case 'generate_captions': {
        const res = await metaAI.generateCaptions(payload.intent, payload.competitorData, payload.hashtagData, payload.bestTime);
        return NextResponse.json({ success: true, result: res });
      }

      case 'generate_smart_dm': {
        const res = await metaAI.generateSmartDM(payload.commentText, payload.userHistory, payload.panchangData);
        return NextResponse.json({ success: true, result: res });
      }

      case 'classify_comment': {
        const res = await metaAI.classifyComment(payload.commentText);
        return NextResponse.json({ success: true, result: res });
      }

      case 'interpret_analytics': {
        const res = await metaAI.interpretAnalytics(payload.insights, payload.competitor, payload.hashtags);
        return NextResponse.json({ success: true, result: res });
      }

      case 'extract_birth_details': {
        const res = await metaAI.extractBirthDetails(payload.flowResponse);
        return NextResponse.json({ success: true, result: res });
      }

      case 'generate_panchang_reading': {
        const res = await metaAI.generatePanchangReading(payload.nakshatra, payload.userLang);
        return NextResponse.json({ success: true, result: res });
      }

      case 'offline_dm_reply': {
        const res = await metaAI.metaAIReplyInDM(payload.message, payload.knowledgeBaseUrl);
        return NextResponse.json({ success: true, result: res });
      }

      default:
        return NextResponse.json({ success: false, error: 'Unknown action specified' }, { status: 400 });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
