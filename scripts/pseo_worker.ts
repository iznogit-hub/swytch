import { Redis } from '@upstash/redis';
import 'dotenv/config';

const XAI_API_KEY = process.env.XAI_API_KEY;
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const NEXT_APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
const CRON_SECRET = process.env.CRON_SECRET || "swytch_cron_secret_dev";
const args = process.argv.slice(2);
const clusterArg = args.find(a => a.startsWith('--cluster='));
const cluster = clusterArg ? clusterArg.split('=')[1] : 'explore';
const batchLimitArg = args.find(a => a.startsWith('--batch-limit='));
const batchLimit = batchLimitArg ? parseInt(batchLimitArg.split('=')[1], 10) : null;
const delayArg = args.find(a => a.startsWith('--delay='));
const pacingDelay = delayArg ? parseInt(delayArg.split('=')[1], 10) : 3000;

const CLUSTER_QUEUE_KEY = `os:pseo_keyword_queue_${cluster}`;
const LEGACY_QUEUE_KEY = 'os:pseo_keyword_queue';
const MAX_WORKERS = 1; // Dropped to 1 for Groq Free Tier limits

// Initialize Redis
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

async function generateSeoArticle(topic: string, modelChoice: "xai" | "groq"): Promise<string | null | "RATE_LIMIT"> {
  if (modelChoice === "xai" && !XAI_API_KEY) {
    console.error("XAI_API_KEY is missing! Falling back to Groq.");
    modelChoice = "groq";
  }
  if (modelChoice === "groq" && !GROQ_API_KEY) {
    console.error("GROQ_API_KEY is missing!");
    return null;
  }

  const payload = {
    model: modelChoice === "xai" ? "grok-3" : "groq/compound",
    messages: [
      {
        role: "system",
        content: cluster === 'blog' 
          ? "Act as an expert, world-class SEO copywriter and spiritual blogger. Write a comprehensive, highly engaging blog post on the topic provided. Strategically include LSI keywords and match search intent. Format with an exact H1, multiple H2s, H3s, and bullet points in Markdown. Use an engaging, relatable tone. CRITICAL: At the end of the article, you MUST include a '## Frequently Asked Questions' section with 3 to 5 common questions formatted exactly as H2s ending in a question mark, immediately followed by a short paragraph answering it. Do not include introductory fluff. Output raw Markdown only."
          : "Act as an expert, world-class SEO copywriter. Write a comprehensive 600-word highly engaging article on the topic provided. Strategically naturally include LSI keywords and match search intent. Format with an exact H1, multiple H2s, H3s, and bullet points in Markdown. CRITICAL: At the end of the article, you MUST include a '## Frequently Asked Questions' section. Under this section, provide 3 to 5 common questions formatted exactly as H2s ending in a question mark (e.g. '## What does this mean?'), immediately followed by a short paragraph answering it. Do not include introductory fluff. Output raw Markdown only."
      },
      {
        role: "user",
        content: `Topic: ${topic}`
      }
    ],
    temperature: 0.7
  };

  const endpoint = modelChoice === "xai" ? "https://api.x.ai/v1/chat/completions" : "https://api.groq.com/openai/v1/chat/completions";
  const apiKey = modelChoice === "xai" ? XAI_API_KEY : GROQ_API_KEY;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify(payload)
    });

    if (response.status === 429) {
      console.log(`[Rate Limit Hit] Need to back off on ${modelChoice}...`);
      return "RATE_LIMIT";
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
  } catch (error) {
    console.error(`[Generation Request Error]`, error);
    return null;
  }
}

async function ingestToNextjs(topic: string, content: string | null, status = "SUCCESS", failureReason: string | null = null): Promise<boolean> {
  const url = `${NEXT_APP_URL}/api/pseo/ingest`;
  
  const slug = topic.toLowerCase().replace(/ /g, "-").replace(/\?/g, "").replace(/'/g, "");
  const seoTitle = topic.length > 60 ? topic.substring(0, 57) + "..." : topic.replace(/\b\w/g, l => l.toUpperCase());
  const metaDesc = content ? (content.length > 157 ? content.substring(0, 157) + "..." : content).replace(/\n/g, " ") : "";
  
  const payload = {
    slug,
    topic,
    seoTitle,
    metaDescription: metaDesc,
    contentMarkdown: content || "",
    status,
    failureReason,
    cluster
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${CRON_SECRET}`
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }
    console.log(`✅ Successfully ingested: ${slug}`);
    return true;
  } catch (error) {
    console.error(`❌ [Ingestion Error for ${slug}]`, error);
    return false;
  }
}

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function workerLoop(workerId: number) {
  let delay = 2000; // 2 seconds starting backoff
  let processedCount = 0;
  
  while (true) {
    if (batchLimit !== null && processedCount >= batchLimit) {
      console.log(`[Worker-${workerId}] 🏁 Batch limit of ${batchLimit} reached. Exiting cleanly.`);
      return;
    }

    try {
      // Pop from cluster queue first, then fallback to legacy queue
      let keyword = await redis.rpop<string>(CLUSTER_QUEUE_KEY);
      let activeQueue = CLUSTER_QUEUE_KEY;

      if (!keyword) {
        keyword = await redis.rpop<string>(LEGACY_QUEUE_KEY);
        activeQueue = LEGACY_QUEUE_KEY;
      }
      
      if (!keyword) {
        console.log(`[Worker-${workerId}] No keywords in ${CLUSTER_QUEUE_KEY} or ${LEGACY_QUEUE_KEY}. Sleeping 10s...`);
        await sleep(10000);
        continue;
      }
      
      console.log(`\n[Worker-${workerId}] Processing keyword: '${keyword}' (${processedCount + 1}/${batchLimit || '∞'})`);
      
      // Fetch user model preference dynamically
      let currentModel = await redis.get<string>("os:pseo_model");
      if (currentModel !== "xai") currentModel = "groq";
      
      const content = await generateSeoArticle(keyword, currentModel as "xai" | "groq");
      
      if (content === "RATE_LIMIT") {
        // Push back
        await redis.rpush(activeQueue, keyword);
        console.log(`[Worker-${workerId}] Backing off for ${delay/1000} seconds...`);
        await sleep(delay);
        delay = Math.min(delay * 2, 60000); // max 60s
        continue;
      }
      
      // Reset backoff on success
      delay = 2000;
      
      if (content) {
        await ingestToNextjs(keyword, content);
      } else {
        await ingestToNextjs(keyword, null, "FAILED", `Failed to generate content via ${currentModel}`);
      }

      processedCount++;
      
      // Pacing delay between items
      await sleep(pacingDelay);
      
    } catch (error) {
      console.error(`[Worker-${workerId}] [Processing Error]`, error);
      await sleep(5000);
    }
  }
}

async function main() {
  console.log(`🤖 Starting Autonomous PSEO Generator Worker [Cluster: ${cluster.toUpperCase()}] with ${MAX_WORKERS} concurrent threads...`);
  
  if (!process.env.UPSTASH_REDIS_REST_URL) {
    console.error("Missing UPSTASH_REDIS_REST_URL in environment.");
    process.exit(1);
  }
  
  // Launch workers
  const workers = Array.from({ length: MAX_WORKERS }, (_, i) => workerLoop(i + 1));
  await Promise.all(workers);
}

main().catch(console.error);
