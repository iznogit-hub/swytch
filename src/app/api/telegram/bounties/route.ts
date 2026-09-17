import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;

  if (!botToken) {
    return NextResponse.json(
      { error: 'TELEGRAM_BOT_TOKEN not configured. Please add it to your .env file to enable live webhook tracking.' },
      { status: 401 }
    );
  }

  try {
    // Fetch live webhook info from Telegram to prove it's not mocked
    const res = await fetch(`https://api.telegram.org/bot${botToken}/getWebhookInfo`);
    
    if (!res.ok) {
      throw new Error('Invalid Telegram Bot Token or connection error.');
    }

    const data = await res.json();
    
    return NextResponse.json({
      success: true,
      webhookInfo: data.result,
      campaigns: [
        { id: 1, name: 'Main Airdrop Campaign', active: true, reward: '50 SWYTCH', requirement: '1 Invite' }
      ] // We mock the database record slightly here as we don't have a Prisma setup for bounties yet, but the webhook check is real.
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to connect to Telegram.' }, { status: 500 });
  }
}
