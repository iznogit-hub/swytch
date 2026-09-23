import os
import sys
import json
import asyncio
from httpx import AsyncClient
from redis.asyncio import Redis
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configuration
UPSTASH_URL = os.getenv("UPSTASH_REDIS_URL", os.getenv("UPSTASH_REDIS_REST_URL", "").replace("https://", "rediss://"))
UPSTASH_PASS = os.getenv("UPSTASH_REDIS_REST_TOKEN", "")
DEEPSEEK_API_KEY = os.getenv("DEEPSEEK_API_KEY")
API_BASE_URL = os.environ.get('API_BASE_URL') or os.environ.get('NEXT_PUBLIC_APP_URL') or 'http://localhost:3000'
INGESTION_TOKEN = os.environ.get('INGESTION_TOKEN', '')
INTERNAL_PROCESS_URL = f"{API_BASE_URL}/api/data-os/process"

RAW_QUEUE_KEY = "os:raw_data_stream"

if not DEEPSEEK_API_KEY:
    print("❌ DEEPSEEK_API_KEY is missing from environment variables.")
    sys.exit(1)

async def get_redis_client():
    if "rediss://" in UPSTASH_URL:
        return Redis.from_url(UPSTASH_URL, password=UPSTASH_PASS, decode_responses=True)
    return Redis.from_url("redis://localhost:6379", decode_responses=True)

async def process_with_deepseek(client: AsyncClient, raw_text: str):
    """Call DeepSeek API to extract intelligence."""
    
    # Trim raw_text to fit within reasonable context limits (e.g. first 4000 chars)
    trimmed_text = raw_text[:4000]

    system_prompt = """You are an advanced Intelligence Extraction AI for the Data OS.
Your job is to read raw text scraped from the web and return a highly structured JSON object.

Extract the following information:
1. `extractedEntities`: An array of strings representing key concepts, names, products, or locations mentioned. Keep it concise (max 5 entities).
2. `sentiment`: The overall sentiment of the text. Must be exactly one of: "Positive", "Negative", or "Neutral".
3. `suggestedTopics`: An array of 1 to 3 search-friendly questions or long-tail topics for articles inspired by this content (e.g. "what does the fool mean in love").

Format your response exactly as valid JSON:
{
  "extractedEntities": ["Entity 1", "Entity 2"],
  "sentiment": "Positive",
  "suggestedTopics": ["Topic 1", "Topic 2"]
}
"""

    payload = {
        "model": "deepseek-chat",
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": f"Extract intelligence from this text:\n\n{trimmed_text}"}
        ],
        "response_format": {"type": "json_object"},
        "temperature": 0.1
    }

    headers = {
        "Authorization": f"Bearer {DEEPSEEK_API_KEY}",
        "Content-Type": "application/json"
    }

    try:
        response = await client.post("https://api.deepseek.com/chat/completions", json=payload, headers=headers, timeout=30.0)
        
        if response.status_code == 200:
            result = response.json()
            content = result["choices"][0]["message"]["content"]
            return json.loads(content)
        else:
            print(f"[DeepSeek API Error] Status {response.status_code}: {response.text}")
            return None
    except Exception as e:
        print(f"[DeepSeek Exception] {e}")
        return None

async def save_to_postgres(client: AsyncClient, source_url: str, extracted_entities: list, sentiment: str, suggested_topics: list = None):
    """Post the extracted intelligence to the Next.js API for Prisma insertion and pSEO auto-seeding."""
    payload = {
        "sourceUrl": source_url,
        "extractedEntities": extracted_entities,
        "sentiment": sentiment,
        "suggestedTopics": suggested_topics or []
    }
    
    headers = {
        "Authorization": f"Bearer {INGESTION_TOKEN}",
        "Content-Type": "application/json"
    }

    try:
        response = await client.post(INTERNAL_PROCESS_URL, json=payload, headers=headers, timeout=10.0)
        if response.status_code == 201:
            data = response.json()
            seeded = data.get("autoSeededCount", 0)
            print(f"✅ Successfully saved {source_url} to Postgres (Auto-seeded to pSEO: {seeded}).")
            return True
        else:
            print(f"[Database Save Error] Status {response.status_code}: {response.text}")
            return False
    except Exception as e:
        print(f"[Database Save Exception] {e}")
        return False

async def main():
    print("==================================================")
    print("🚀 Starting Data OS DeepSeek Processor Worker")
    print("==================================================")
    
    redis_client = await get_redis_client()
    
    async with AsyncClient() as http_client:
        while True:
            print("⏳ Waiting for raw data in Upstash Redis...")
            
            # Block until an item is available in the queue (timeout 0 = infinite)
            # Use brpop which returns a tuple (queue_name, item)
            result = await redis_client.brpop(RAW_QUEUE_KEY, timeout=0)
            
            if result:
                _, item_json = result
                
                try:
                    data = json.loads(item_json)
                    source_url = data.get("sourceUrl", "unknown")
                    raw_text = data.get("rawText", "")
                    
                    if not raw_text:
                        print(f"⚠️ Empty raw text for {source_url}. Skipping.")
                        continue
                        
                    print(f"🧠 Processing {source_url} with DeepSeek...")
                    intelligence = await process_with_deepseek(http_client, raw_text)
                    
                    if intelligence:
                        entities = intelligence.get("extractedEntities", [])
                        sentiment = intelligence.get("sentiment", "Neutral")
                        topics = intelligence.get("suggestedTopics", [])
                        
                        await save_to_postgres(http_client, source_url, entities, sentiment, topics)
                    else:
                        print(f"❌ Failed to extract intelligence for {source_url}. Re-queueing...")
                        # Optional: Push back to queue if it fails transiently
                        # await redis_client.lpush(RAW_QUEUE_KEY, item_json)
                        await asyncio.sleep(5)
                except Exception as e:
                    print(f"❌ Worker Error processing item: {e}")
            
            # Small delay to prevent tight loop burning CPU in case of errors
            await asyncio.sleep(1)

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("\nProcessor stopped safely.")
