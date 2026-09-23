import 'dotenv/config';
import { Redis } from '@upstash/redis';

// Configuration
const UPSTASH_URL = process.env.UPSTASH_REDIS_REST_URL || "";
const UPSTASH_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || "";
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;
const API_BASE_URL = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
const INGESTION_TOKEN = process.env.INGESTION_TOKEN || '';
const INTERNAL_PROCESS_URL = `${API_BASE_URL}/api/data-os/process`;

const RAW_QUEUE_KEY = "os:raw_data_stream";

if (!DEEPSEEK_API_KEY) {
  console.error("❌ DEEPSEEK_API_KEY is missing from environment variables.");
  process.exit(1);
}

// Initialize Redis Client
const redis = new Redis({
  url: UPSTASH_URL,
  token: UPSTASH_TOKEN,
});

async function processWithDeepSeek(rawText: string) {
  // Trim rawText to fit reasonable context limits (e.g. 4000 chars)
  const trimmedText = rawText.substring(0, 4000);

  const systemPrompt = `You are an advanced Intelligence Extraction AI for the Data OS.
Your job is to read raw text scraped from the web and return a highly structured JSON object.

Extract the following information:
1. \`extractedEntities\`: An array of strings representing key concepts, names, products, or locations mentioned. Keep it concise (max 5 entities).
2. \`sentiment\`: The overall sentiment of the text. Must be exactly one of: "Positive", "Negative", or "Neutral".
3. \`suggestedTopics\`: An array of 1 to 3 search-friendly questions or long-tail topics for articles inspired by this content (e.g. "how to read two of cups in love").

Format your response exactly as valid JSON:
{
  "extractedEntities": ["Entity 1", "Entity 2"],
  "sentiment": "Positive",
  "suggestedTopics": ["Topic 1", "Topic 2"]
}`;

  const payload = {
    model: "deepseek-chat",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: `Extract intelligence from this text:\n\n${trimmedText}` }
    ],
    response_format: { type: "json_object" },
    temperature: 0.1
  };

  try {
    const response = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${DEEPSEEK_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      const result = await response.json();
      const content = result.choices[0].message.content;
      return JSON.parse(content);
    } else {
      const text = await response.text();
      console.error(`[DeepSeek API Error] Status ${response.status}: ${text}`);
      return null;
    }
  } catch (error) {
    console.error(`[DeepSeek Exception]`, error);
    return null;
  }
}

async function saveToPostgres(sourceUrl: string, extractedEntities: string[], sentiment: string, suggestedTopics: string[] = []) {
  const payload = {
    sourceUrl,
    extractedEntities,
    sentiment,
    suggestedTopics,
  };

  try {
    const response = await fetch(INTERNAL_PROCESS_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${INGESTION_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (response.status === 201) {
      console.log(`✅ Successfully saved ${sourceUrl} to Postgres.`);
      return true;
    } else {
      const text = await response.text();
      console.error(`[Database Save Error] Status ${response.status}: ${text}`);
      return false;
    }
  } catch (error) {
    console.error(`[Database Save Exception]`, error);
    return false;
  }
}

async function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  console.log("==================================================");
  console.log("🚀 Starting Data OS DeepSeek Processor Worker (TS)");
  console.log("==================================================");

  while (true) {
    console.log("⏳ Waiting for raw data in Upstash Redis...");

    try {
      // Pop from the right (oldest first)
      const itemJson = await redis.rpop(RAW_QUEUE_KEY);

      if (itemJson) {
        let data;
        try {
          data = typeof itemJson === 'string' ? JSON.parse(itemJson) : itemJson;
        } catch (e) {
          console.error("Failed to parse JSON from Redis:", itemJson);
          continue;
        }

        const sourceUrl = data.sourceUrl || "unknown";
        const rawText = data.rawText || "";

        if (!rawText) {
          console.log(`⚠️ Empty raw text for ${sourceUrl}. Skipping.`);
          continue;
        }

        console.log(`🧠 Processing ${sourceUrl} with DeepSeek...`);
        const intelligence = await processWithDeepSeek(rawText);

        if (intelligence) {
          const entities = intelligence.extractedEntities || [];
          const sentiment = intelligence.sentiment || "Neutral";
          const topics = intelligence.suggestedTopics || [];

          await saveToPostgres(sourceUrl, entities, sentiment, topics);
        } else {
          console.log(`❌ Failed to extract intelligence for ${sourceUrl}.`);
          // Could re-queue here if desired
          await sleep(5000);
        }
      } else {
        // Queue is empty, wait before polling again
        await sleep(5000);
      }
    } catch (error) {
      console.error(`❌ Worker Error processing item:`, error);
      await sleep(5000);
    }
    
    await sleep(1000); // 1 sec delay between loops
  }
}

main().catch(console.error);
