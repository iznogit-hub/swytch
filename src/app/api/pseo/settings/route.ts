import { NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';

// Initialize Redis
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

const MODEL_KEY = "os:pseo_model";

export async function GET() {
  try {
    let model = await redis.get<string>(MODEL_KEY);
    if (!model) {
      model = "xai"; // default
      await redis.set(MODEL_KEY, model);
    }
    return NextResponse.json({ model });
  } catch (error) {
    console.error("Failed to fetch model setting:", error);
    return NextResponse.json({ error: "Failed to fetch setting" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { model } = await req.json();
    
    if (model !== "xai" && model !== "groq") {
      return NextResponse.json({ error: "Invalid model selected" }, { status: 400 });
    }

    await redis.set(MODEL_KEY, model);
    
    return NextResponse.json({ success: true, model });
  } catch (error) {
    console.error("Failed to update model setting:", error);
    return NextResponse.json({ error: "Failed to update setting" }, { status: 500 });
  }
}
