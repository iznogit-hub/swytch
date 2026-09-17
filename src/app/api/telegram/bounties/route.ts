import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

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
    
    // Fetch live bounties from Firestore instead of mocking
    const bountiesRef = collection(db, 'telegram_bounties');
    const snapshot = await getDocs(bountiesRef);
    const campaigns: any[] = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    // Fallback if the database is completely empty (initial setup)
    if (campaigns.length === 0) {
      campaigns.push({
         id: "default-setup",
         name: "Awaiting Configuration",
         active: false,
         reward: "0 SWYTCH",
         requirement: "Configure in Swytch OS"
      });
    }
    
    return NextResponse.json({
      success: true,
      webhookInfo: data.result,
      campaigns
    });
  } catch (error: any) {
    console.error('[Telegram Bounties Error]', error);
    return NextResponse.json({ error: error.message || 'Failed to connect to Telegram or Firestore.' }, { status: 500 });
  }
}
