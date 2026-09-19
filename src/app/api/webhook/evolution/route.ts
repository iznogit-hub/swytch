import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { generateText } from 'ai';
import { createGroq } from '@ai-sdk/groq';
import { sendWhatsAppMessage } from '@/lib/evolution-api';

const prisma = new PrismaClient();
const groq = createGroq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
  try {
    const payload = await req.json();

    // The webhook payload structure depends on Evolution API v2 specs.
    // Usually it's wrapped in an array or object depending on configuration.
    // Assuming MESSAGES_UPSERT event format.
    const messageEvent = payload.data || payload;

    // Guard: Prevent self-reply loops
    if (messageEvent?.key?.fromMe === true) {
      return NextResponse.json({ status: 'ignored' }, { status: 200 });
    }

    // Extract Sender Phone (Strip WhatsApp suffixes)
    const remoteJid = messageEvent?.key?.remoteJid;
    if (!remoteJid) {
      return NextResponse.json({ status: 'ignored' }, { status: 200 });
    }
    const senderPhone = remoteJid.replace('@s.whatsapp.net', '');

    // Extract incoming text
    const incomingText =
      messageEvent?.message?.conversation ||
      messageEvent?.message?.extendedTextMessage?.text;

    if (!incomingText) {
      return NextResponse.json({ status: 'ignored' }, { status: 200 });
    }

    // Lookup lead in CRM
    const lead = await prisma.liveIntentLead.findFirst({
      where: {
        phoneNumber: senderPhone,
        status: 'CONVERTED',
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!lead) {
      // Ignore unknown numbers for the autonomous loop
      return NextResponse.json({ status: 'ignored_unrecognized' }, { status: 200 });
    }

    // AI Generation
    const systemPrompt = `You are an intuitive, concise assistant for Shining Tarot. Answer the user's inquiry organically in 2-3 sentences based on their requested topic. Do not sound robotic. Context: User originally showed intent in '${lead.topic}'.`;

    const { text: aiReplyText } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      system: systemPrompt,
      prompt: incomingText,
    });

    // Dispatch reply via Evolution API
    await sendWhatsAppMessage(senderPhone, aiReplyText);

    return NextResponse.json({ status: 'success' }, { status: 200 });
  } catch (error: any) {
    console.error('[Evolution Webhook Error]', error);
    return NextResponse.json({ status: 'error', details: error.message }, { status: 500 });
  }
}
