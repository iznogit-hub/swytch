import { NextRequest, NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';
import { sinkProcessedData, ProcessedDataInput } from '@/lib/db-sink';

const redis = Redis.fromEnv();

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Atomically pop up to 50 items from the right of the list (FIFO ordering combined with lpush)
    const rawPayloads = await redis.rpop('os:raw_data_stream', 50);

    if (!rawPayloads || rawPayloads.length === 0) {
      return NextResponse.json({ status: 'No data to process' }, { status: 200 });
    }

    const payloadsToProcess = Array.isArray(rawPayloads) ? rawPayloads : [rawPayloads];
    const processedDataBatch: ProcessedDataInput[] = [];

    // Process each payload via DeepSeek API
    for (const raw of payloadsToProcess) {
      // In Upstash rpop returns strings or parsed JSON depending on client setup.
      // If it's a string, we parse it.
      const payload = typeof raw === 'string' ? JSON.parse(raw) : raw;
      const rawText = payload.rawText;
      const sourceUrl = payload.sourceUrl;

      if (!rawText) continue;

      try {
        const response = await fetch('https://api.deepseek.com/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`,
          },
          body: JSON.stringify({
            model: 'deepseek-chat',
            messages: [
              {
                role: 'system',
                content: "Extract the primary entities, sentiment, and core claims from the following text. Return ONLY a strict JSON object matching this schema: { extractedEntities: [...], sentiment: 'Positive|Neutral|Negative' }.",
              },
              {
                role: 'user',
                content: rawText,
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
          processedDataBatch.push({
            sourceUrl: sourceUrl || 'unknown',
            extractedEntities: parsedContent.extractedEntities || [],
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
    });
  } catch (error: any) {
    console.error('[Process Stream Error]', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
