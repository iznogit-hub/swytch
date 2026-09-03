import { NextRequest, NextResponse } from 'next/server';
import { classifyInboundBatch } from '@/lib/nlp-intent-classifier';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const messages = Array.isArray(body?.messages)
      ? body.messages
      : [
          'What is the price for the 78-card tarot deck? Can I pay via UPI?',
          'Is this reading really accurate or just superstition?',
          'My moon sign is Scorpio and career is stuck, what remedy should I do?',
          'Claimed with positive energy! Love your daily reels Amber!',
          'Where is the link to book personal consultation with Naina?',
        ];

    const results = classifyInboundBatch(messages);

    return NextResponse.json(results, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to process intent classification batch', details: error?.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Default live demo batch
  const defaultComments = [
    'What is the price for the 78-card tarot deck? Can I pay via UPI?',
    'Is this reading really accurate or just superstition?',
    'My moon sign is Scorpio and career is stuck, what remedy should I do?',
    'Claimed with positive energy! Love your daily reels Amber!',
    'Where is the link to book personal consultation with Naina?',
    'How much for express shipping to Bangalore? Want one deck!',
    'Does Sade Sati really affect Gemini this year?',
  ];

  const results = classifyInboundBatch(defaultComments);
  return NextResponse.json(results, {
    status: 200,
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
