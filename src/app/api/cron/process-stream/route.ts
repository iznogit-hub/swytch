import { NextRequest, NextResponse } from 'next/server';
import { verifyCronSecret } from '@/lib/cron-auth';
import { getRedis } from '@/lib/redis';
import { sinkProcessedData, ProcessedDataInput } from '@/lib/db-sink';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(req: NextRequest) {
  try {
    if (!verifyCronSecret(req)) {
      return new Response('Unauthorized', { status: 401 });
    }
    const redis = getRedis();
    if (!redis) {
      return NextResponse.json({ status: 'Redis is not configured', processedCount: 0, redis: false }, { status: 503 });
    }

    // Atomically pop up to 50 items from the right of the list (FIFO ordering combined with lpush)
    const rawPayloads = await redis.rpop('os:raw_data_stream', 50);

    if (!rawPayloads || (Array.isArray(rawPayloads) && rawPayloads.length === 0)) {
      return NextResponse.json({ status: 'No data to process', processedCount: 0 }, { status: 200 });
    }

    const payloadsToProcess = Array.isArray(rawPayloads) ? rawPayloads : [rawPayloads];
    const processedDataBatch: ProcessedDataInput[] = [];
    let seededTopicsCount = 0;

    // Process each payload via DeepSeek API
    for (const raw of payloadsToProcess) {
      const payload = typeof raw === 'string' ? JSON.parse(raw) : raw;
      const rawText = payload?.rawText;
      const sourceUrl = payload?.sourceUrl;

      if (!rawText) continue;

      try {
        const apiKey = process.env.DEEPSEEK_API_KEY;
        if (!apiKey) {
          console.warn('[Process Stream] DEEPSEEK_API_KEY is not configured');
          continue;
        }

        const response = await fetch('https://api.deepseek.com/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: 'deepseek-chat',
            messages: [
              {
                role: 'system',
                content: 'Extract the primary entities, sentiment, and 2-4 high-intent search questions/topics for programmatic blog SEO. Return ONLY a strict JSON object matching this schema: { "extractedEntities": string[], "sentiment": "Positive|Neutral|Negative", "suggestedTopics": string[] }.',
              },
              {
                role: 'user',
                content: String(rawText).slice(0, 4000),
              }
            ],
            response_format: { type: 'json_object' }
          }),
        });

        if (!response.ok) {
          console.error(`DeepSeek API error: ${response.status} ${response.statusText}`);
          continue;
        }

        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;
        
        if (content) {
          const parsedContent = JSON.parse(content);
          const entities: string[] = Array.isArray(parsedContent.extractedEntities) ? parsedContent.extractedEntities : [];
          const suggestedTopics: string[] = Array.isArray(parsedContent.suggestedTopics) ? parsedContent.suggestedTopics : [];

          // Auto-seed topics into pSEO Blog queue
          for (const topic of suggestedTopics) {
            if (typeof topic === 'string' && topic.trim().length >= 8 && topic.trim().length <= 90 && !topic.includes('http')) {
              await redis.lpush('os:pseo_keyword_queue_blog', topic.trim()).catch(() => {});
              seededTopicsCount++;
            }
          }

          // Merge entities and topics for rich dashboard display
          const combinedEntities = Array.from(new Set([...entities, ...suggestedTopics]));

          processedDataBatch.push({
            sourceUrl: sourceUrl || 'unknown',
            extractedEntities: combinedEntities,
            sentiment: parsedContent.sentiment || 'Neutral',
          });
        }
      } catch (err) {
        console.error(`Failed to process payload for URL ${sourceUrl}:`, err);
      }
    }

    // Bulk insert into Postgres
    if (processedDataBatch.length > 0) {
      await sinkProcessedData(processedDataBatch);
    }

    return NextResponse.json({
      status: 'Processed',
      processedCount: processedDataBatch.length,
      requestedCount: payloadsToProcess.length,
      seededTopicsCount,
    });
  } catch (error: any) {
    console.error('[Process Stream Error]', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
