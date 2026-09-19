import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { generateText } from 'ai';
import { groq } from '@ai-sdk/groq';
import crypto from 'crypto';

const prisma = new PrismaClient();

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET || 'swytch_cron_secret_dev'}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const leads = await prisma.liveIntentLead.findMany({
      where: { status: 'UNPROCESSED' },
      orderBy: { intentScore: 'desc' },
      take: 50,
    });

    if (leads.length === 0) {
      return NextResponse.json({ message: 'No unprocessed leads found.' });
    }

    const results = [];

    for (const lead of leads) {
      const token = `LID_${crypto.randomBytes(4).toString('hex')}`;
      const waPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '1234567890';
      const tgBotUsername = process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME || 'ShiningTarotBot';
      const ctaUrl = `https://t.me/${tgBotUsername}?start=${token}`;

      const prompt = `Write a helpful, 2-to-3 sentence organic reply addressing the user's intent based on their post. 
Naturally include this resource link: ${ctaUrl}. 
Never sound like an advertisement. Match casual forum tone.

User Post: "${lead.content}"`;

      try {
        const { text } = await generateText({
          model: groq('llama-3.3-70b-versatile'),
          system: "You are an authentic, helpful forum member providing genuine advice.",
          prompt,
          temperature: 0.7,
        });

        await prisma.liveIntentLead.update({
          where: { id: lead.id },
          data: {
            draftReply: text,
            attributionToken: token,
            status: 'DRAFTED',
          }
        });

        results.push({ id: lead.id, status: 'DRAFTED', token });
      } catch (genError: any) {
        console.error(`[Drafting Error - Lead ${lead.id}]:`, genError);
      }
    }

    return NextResponse.json({ success: true, processedCount: results.length, results });
  } catch (error: any) {
    console.error('[Draft Replies Cron Error]:', error);
    return NextResponse.json({ error: 'Failed to draft replies', details: error.message }, { status: 500 });
  }
}
