import { NextResponse } from 'next/server';
import { after } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import { sendWhatsAppMessage } from '@/lib/evolution-api';
import { syncLeadToMailerLite } from '@/lib/mailerlite-event-router';
import { fireMetaConversionEvent } from '@/lib/meta-graph';

const prisma = new PrismaClient();

const ingestSchema = z.object({
  phoneNumber: z.string(),
  telegramId: z.string(),
  attributionToken: z.string().nullable().optional(),
});

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    const secret = process.env.SWYTCH_INGEST_SECRET || process.env.CRON_SECRET || 'swytch_cron_secret_dev';
    if (authHeader !== `Bearer ${secret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { phoneNumber, telegramId, attributionToken } = ingestSchema.parse(body);

    let convertedLead = null;

    if (attributionToken) {
      const existingLead = await prisma.liveIntentLead.findUnique({
        where: { attributionToken }
      });

      if (existingLead) {
        convertedLead = await prisma.liveIntentLead.update({
          where: { id: existingLead.id },
          data: {
            phoneNumber,
            telegramId,
            status: 'CONVERTED'
          }
        });
      }
    }

    if (!convertedLead) {
      // Direct message to bot without valid attribution token
      convertedLead = await prisma.liveIntentLead.create({
        data: {
          source: 'telegram_direct',
          authorId: telegramId,
          content: 'Direct contact via Telegram',
          postUrl: '',
          intentScore: 100,
          topic: 'Direct Inbound',
          phoneNumber,
          telegramId,
          status: 'CONVERTED'
        }
      });
    }

    // Fire welcome message via Evolution API
    await sendWhatsAppMessage(
      phoneNumber, 
      "✨ Welcome to Shining Tarot! Your profile is verified. I'll be sending your personalized readings here."
    );

    // V5 Autonomous Background Loop (No blocking await)
    after(async () => {
      await Promise.allSettled([
        syncLeadToMailerLite(convertedLead),
        fireMetaConversionEvent(convertedLead)
      ]);
    });

    return NextResponse.json({ success: true, leadId: convertedLead.id });
  } catch (error: any) {
    console.error('[Ingest Webhook Error]:', error);
    return NextResponse.json({ error: 'Failed to process lead', details: error.message }, { status: 500 });
  }
}

