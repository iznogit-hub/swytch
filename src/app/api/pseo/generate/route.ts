import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { Redis } from '@upstash/redis';

const prisma = new PrismaClient();
const XAI_API_KEY = process.env.XAI_API_KEY;
const GROQ_API_KEY = process.env.GROQ_API_KEY;

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

export const maxDuration = 60; // Allow Vercel to run this for 60s
export const dynamic = 'force-dynamic';

async function mineGoogleAutocomplete(seed: string): Promise<string[]> {
  try {
    const res = await fetch(`http://suggestqueries.google.com/complete/search?client=chrome&q=${encodeURIComponent(seed)}`);
    const data = await res.json();
    if (data.length > 1 && Array.isArray(data[1])) {
      return data[1];
    }
  } catch (e) {
    console.error('[Google Autocomplete Error]', e);
  }
  return [];
}

async function generateSeoArticle(
  topic: string, 
  modelChoice: 'xai' | 'groq', 
  cluster: string
): Promise<string | null> {
  const isGroq = modelChoice === 'groq';
  const apiKey = isGroq ? GROQ_API_KEY : XAI_API_KEY;

  if (!apiKey) {
    // If preferred key is missing, attempt fallback
    if (isGroq && XAI_API_KEY) {
      return generateSeoArticle(topic, 'xai', cluster);
    }
    if (!isGroq && GROQ_API_KEY) {
      return generateSeoArticle(topic, 'groq', cluster);
    }
    console.error(`Neither GROQ_API_KEY nor XAI_API_KEY is configured.`);
    return null;
  }

  const endpoint = isGroq 
    ? 'https://api.groq.com/openai/v1/chat/completions'
    : 'https://api.x.ai/v1/chat/completions';
  
  const modelName = isGroq ? 'llama-3.3-70b-versatile' : 'grok-3';

  const systemPrompt = cluster === 'blog'
    ? "Act as an expert, world-class SEO copywriter and spiritual blogger. Write a comprehensive, highly engaging blog post on the topic provided. Strategically include LSI keywords and match search intent. Format with an exact H1, multiple H2s, H3s, and bullet points in Markdown. Use an engaging, relatable tone. CRITICAL: At the end of the article, you MUST include a '## Frequently Asked Questions' section with 3 to 5 common questions formatted exactly as H2s ending in a question mark, immediately followed by a short paragraph answering it. Do not include introductory fluff. Output raw Markdown only."
    : "Act as an expert, world-class SEO copywriter. Write a comprehensive 600-word highly engaging article on the topic provided. Strategically naturally include LSI keywords and match search intent. Format with an exact H1, multiple H2s, H3s, and bullet points in Markdown. CRITICAL: At the end of the article, you MUST include a '## Frequently Asked Questions' section with 3 to 5 common questions formatted exactly as H2s ending in a question mark, immediately followed by a short paragraph answering it. Do not include introductory fluff. Output raw Markdown only.";

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: modelName,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Topic: ${topic}` }
        ],
        temperature: 0.7
      })
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`LLM API error (${res.status}): ${errText}`);
    }

    const data = await res.json();
    return data.choices?.[0]?.message?.content?.trim() || null;
  } catch (e) {
    console.error(`[${modelChoice.toUpperCase()} Generation Error]`, e);
    return null;
  }
}

export async function POST(req: Request) {
  try {
    let reqBody: any = {};
    try {
      reqBody = await req.json();
    } catch {
      // Body is optional
    }

    // 1. Determine Model & Cluster
    let modelChoice: 'xai' | 'groq' = reqBody.model;
    if (!modelChoice || (modelChoice !== 'xai' && modelChoice !== 'groq')) {
      try {
        const storedModel = await redis.get<string>('os:pseo_model');
        modelChoice = storedModel === 'groq' ? 'groq' : 'xai';
      } catch {
        modelChoice = GROQ_API_KEY ? 'groq' : 'xai';
      }
    }

    const cluster: string = reqBody.cluster || 'blog'; // Default to blog since most active pages are blog
    const batchSize = Math.min(Math.max(Number(reqBody.batchSize) || 2, 1), 5); // 2-3 items per trigger to stay well within timeout

    // 2. Fetch keywords from Redis queues if available
    const keywords: string[] = [];
    const clusterQueueKey = `os:pseo_keyword_queue_${cluster}`;
    const legacyQueueKey = 'os:pseo_keyword_queue';

    try {
      // Attempt popping from cluster queue
      for (let i = 0; i < batchSize; i++) {
        const item = await redis.rpop<string>(clusterQueueKey);
        if (item) {
          keywords.push(item);
        } else {
          break;
        }
      }

      // If cluster queue had fewer items, fallback to legacy queue
      if (keywords.length < batchSize) {
        const needed = batchSize - keywords.length;
        for (let i = 0; i < needed; i++) {
          const item = await redis.rpop<string>(legacyQueueKey);
          if (item) {
            keywords.push(item);
          } else {
            break;
          }
        }
      }
    } catch (redisErr) {
      console.warn('[Redis Queue Pop Warning]', redisErr);
    }

    // 3. Fallback to native Autocomplete mining if queues were empty
    if (keywords.length === 0) {
      const mined = await mineGoogleAutocomplete(cluster === 'blog' ? 'tarot reading meaning' : 'tarot card');
      if (mined.length > 0) {
        keywords.push(...mined.slice(0, batchSize));
      }
    }

    if (keywords.length === 0) {
      return NextResponse.json({
        success: false,
        error: 'No keywords available in Redis queues and autocomplete returned empty.'
      }, { status: 400 });
    }

    const results = [];

    // 4. Generate and Save
    for (const keyword of keywords) {
      const content = await generateSeoArticle(keyword, modelChoice, cluster);
      const slug = keyword
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

      if (!content) {
        await prisma.pseoPage.upsert({
          where: { slug },
          update: {
            topic: keyword,
            cluster,
            status: 'FAILED',
            failureReason: `Failed to generate content via ${modelChoice}`
          },
          create: {
            slug,
            topic: keyword,
            cluster,
            seoTitle: '',
            metaDescription: '',
            contentMarkdown: '',
            status: 'FAILED',
            failureReason: `Failed to generate content via ${modelChoice}`
          },
        });
        results.push({ keyword, status: 'failed', reason: `Failed via ${modelChoice}` });
        continue;
      }

      const seoTitle = keyword.length > 60 
        ? keyword.substring(0, 57) + '...' 
        : keyword.replace(/\b\w/g, c => c.toUpperCase());
      const metaDescription = content.substring(0, 157).replace(/\n/g, ' ') + '...';

      const newPage = await prisma.pseoPage.upsert({
        where: { slug },
        update: {
          topic: keyword,
          cluster,
          seoTitle,
          metaDescription,
          contentMarkdown: content,
          status: 'SUCCESS',
          failureReason: null
        },
        create: {
          slug,
          topic: keyword,
          cluster,
          seoTitle,
          metaDescription,
          contentMarkdown: content,
          status: 'SUCCESS',
          failureReason: null
        },
      });

      results.push({ 
        keyword, 
        status: 'success', 
        id: newPage.id, 
        slug, 
        cluster, 
        model: modelChoice 
      });
    }

    return NextResponse.json({ 
      success: true, 
      model: modelChoice, 
      cluster, 
      processed: results 
    });
  } catch (error: any) {
    console.error('[Native PSEO Generation Error]:', error);
    return NextResponse.json({ 
      error: 'Failed to run native pSEO miner', 
      details: error.message 
    }, { status: 500 });
  }
}
