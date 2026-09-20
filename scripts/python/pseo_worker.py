import os
import json
import time
import requests
import threading
from concurrent.futures import ThreadPoolExecutor
from dotenv import load_dotenv
from redis import Redis

load_dotenv()

XAI_API_KEY = os.getenv("XAI_API_KEY")
NEXT_APP_URL = os.getenv("NEXT_PUBLIC_APP_URL", "http://localhost:3000")
CRON_SECRET = os.getenv("CRON_SECRET", "swytch_cron_secret_dev")

UPSTASH_URL = os.getenv("UPSTASH_REDIS_REST_URL", "").replace("https://", "rediss://")
UPSTASH_PASS = os.getenv("UPSTASH_REDIS_REST_TOKEN", "")

QUEUE_KEY = "os:pseo_keyword_queue"
MAX_WORKERS = 5 # Number of concurrent threads hitting the xAI API

def get_redis_client():
    if "rediss://" in UPSTASH_URL:
        return Redis.from_url(UPSTASH_URL, password=UPSTASH_PASS, decode_responses=True)
    return Redis.from_url("redis://localhost:6379", decode_responses=True)

def generate_seo_article(topic):
    """Generates a 600-word SEO article using Grok (xAI)."""
    if not XAI_API_KEY:
        print("XAI_API_KEY is missing!")
        return None

    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {XAI_API_KEY}"
    }

    payload = {
        "model": "grok-3",
        "messages": [
            {
                "role": "system",
                "content": "Act as an expert, world-class SEO copywriter. Write a comprehensive 600-word highly engaging article on the topic provided. Strategically naturally include LSI keywords and match search intent. Format with an exact H1, multiple H2s, H3s, and bullet points in Markdown. CRITICAL: At the end of the article, you MUST include a '## Frequently Asked Questions' section. Under this section, provide 3 to 5 common questions formatted exactly as H2s ending in a question mark (e.g. '## What does this mean?'), immediately followed by a short paragraph answering it. Do not include introductory fluff. Output raw Markdown only."
            },
            {
                "role": "user",
                "content": f"Topic: {topic}"
            }
        ],
        "temperature": 0.7
    }

    try:
        response = requests.post("https://api.x.ai/v1/chat/completions", headers=headers, json=payload, timeout=60)
        
        if response.status_code == 429:
            print(f"[{threading.current_thread().name}] [Rate Limit Hit] Need to back off...")
            return "RATE_LIMIT"
            
        response.raise_for_status()
        data = response.json()
        return data['choices'][0]['message']['content'].strip()
    except requests.exceptions.RequestException as e:
        print(f"[{threading.current_thread().name}] [xAI Generation Request Error] {e}")
        return None
    except Exception as e:
        print(f"[{threading.current_thread().name}] [xAI Generation Unknown Error] {e}")
        return None

def ingest_to_nextjs(topic, content, status="SUCCESS", failure_reason=None):
    """Pushes the generated content to the Next.js backend."""
    url = f"{NEXT_APP_URL}/api/pseo/ingest"
    
    slug = topic.lower().replace(" ", "-").replace("?", "").replace("'", "")
    seo_title = (topic[:57] + "...") if len(topic) > 60 else topic.title()
    meta_desc = content[:157] + "..." if content else "" 
    
    payload = {
        "slug": slug,
        "topic": topic,
        "seoTitle": seo_title,
        "metaDescription": meta_desc.replace("\n", " ") if meta_desc else "",
        "contentMarkdown": content if content else "",
        "status": status,
        "failureReason": failure_reason
    }

    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {CRON_SECRET}"
    }

    try:
        res = requests.post(url, headers=headers, json=payload)
        res.raise_for_status()
        print(f"[{threading.current_thread().name}] ✅ Successfully ingested: {slug}")
        return True
    except Exception as e:
        print(f"[{threading.current_thread().name}] ❌ [Ingestion Error for {slug}] {e}")
        return False

def process_keyword(redis_client, backoff_state):
    """Worker function for a single thread to process one keyword."""
    try:
        keyword = redis_client.rpop(QUEUE_KEY)
        
        if not keyword:
            return False # Queue empty
            
        print(f"\n[{threading.current_thread().name}] Processing keyword: '{keyword}'")
        content = generate_seo_article(keyword)
        
        if content == "RATE_LIMIT":
            # Push the keyword back to the queue
            redis_client.rpush(QUEUE_KEY, keyword)
            
            # Simple per-thread exponential backoff state
            current_backoff = backoff_state.get('delay', 2)
            print(f"[{threading.current_thread().name}] Backing off for {current_backoff} seconds...")
            time.sleep(current_backoff)
            backoff_state['delay'] = min(current_backoff * 2, 60)
            return True
            
        # Reset backoff on success
        backoff_state['delay'] = 2
        
        if content:
            ingest_to_nextjs(keyword, content)
        else:
            ingest_to_nextjs(keyword, None, status="FAILED", failure_reason="Failed to generate content via xAI")
        
        return True
    except Exception as e:
        print(f"[{threading.current_thread().name}] [Processing Error] {e}")
        return True

def main():
    print(f"🤖 Starting Autonomous PSEO Generator Worker with {MAX_WORKERS} concurrent threads...")
    redis_client = get_redis_client()
    
    # Thread-local storage for backoff states to prevent threads from locking each other
    local_data = threading.local()

    def worker_loop():
        if not hasattr(local_data, 'backoff_state'):
            local_data.backoff_state = {'delay': 2}
            
        while True:
            processed = process_keyword(redis_client, local_data.backoff_state)
            if not processed:
                # Queue is empty, sleep and check again later
                time.sleep(10)
            else:
                # Small delay between items to not overwhelm the network immediately
                time.sleep(0.5)

    # Launch threads
    with ThreadPoolExecutor(max_workers=MAX_WORKERS) as executor:
        for _ in range(MAX_WORKERS):
            executor.submit(worker_loop)

