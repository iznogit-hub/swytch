import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 800));

    return NextResponse.json({
      success: true,
      draft: "Hi there! Thank you so much for the kind words, I'm thrilled the Saturn return reading resonated with you! 💫 I don't currently offer private readings as I'm focusing my energy on creating general daily and weekly content for the collective, but I deeply appreciate your support. Keep an eye out for tomorrow's reading! Much love, Amber ✨",
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
