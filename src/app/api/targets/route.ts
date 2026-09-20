import { NextRequest, NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();
const TARGETS_KEY = 'os:scrape_targets';

export async function GET() {
  try {
    const targets = await redis.smembers(TARGETS_KEY);
    return NextResponse.json({ targets: targets || [] }, { status: 200 });
  } catch (error: any) {
    console.error('[API Targets Error]', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { target } = await req.json();
    
    if (!target || typeof target !== 'string') {
      return NextResponse.json({ error: 'Invalid target URL' }, { status: 400 });
    }

    // Basic URL validation
    try {
      new URL(target);
    } catch {
      return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 });
    }

    await redis.sadd(TARGETS_KEY, target);
    return NextResponse.json({ success: true, target }, { status: 201 });
  } catch (error: any) {
    console.error('[API Targets Error]', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { target } = await req.json();
    
    if (!target) {
      return NextResponse.json({ error: 'Target is required' }, { status: 400 });
    }

    await redis.srem(TARGETS_KEY, target);
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error('[API Targets Error]', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
