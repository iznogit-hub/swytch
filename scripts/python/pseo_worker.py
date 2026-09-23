import os
import sys
import json
import time
import requests
import threading
from concurrent.futures import ThreadPoolExecutor
from dotenv import load_dotenv
from redis import Redis

load_dotenv()

XAI_API_KEY = os.getenv("XAI_API_KEY")
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
NEXT_APP_URL = os.getenv("NEXT_PUBLIC_APP_URL", "http://localhost:3000")
CRON_SECRET = os.getenv("CRON_SECRET", "swytch_cron_secret_dev")

UPSTASH_URL = os.getenv("UPSTASH_REDIS_REST_URL", "").replace("https://", "rediss://")
UPSTASH_PASS = os.getenv("UPSTASH_REDIS_REST_TOKEN", "")

# Parse cluster from args: --cluster=blog or --cluster=explore (defaults to explore)
cluster = "explore"
for arg in sys.argv[1:]:
    if arg.startswith("--cluster="):
        cluster = arg.split("=")[1].strip()

CLUSTER_QUEUE_KEY = f"os:pseo_keyword_queue_{cluster}"
LEGACY_QUEUE_KEY = "os:pseo_keyword_queue"
MAX_WORKERS = 1  # Safe default to avoid rate limits

def get_redis_client():
    if "rediss://" in UPSTASH_URL:
        return Redis.from_url(UPSTASH_URL, password=UPSTASH_PASS, decode_responses=True)
    return Redis.from_url("redis://localhost:6379", decode_responses=True)

def generate_seo_article(topic, model_choice="groq"):
    """Generates an SEO article using Groq or xAI."""
    use_groq = model_choice == "groq"
    api_key = GROQ_API_KEY if use_groq else XAI_API_KEY
    
    if not api_key:
        # Fallback if preferred key is missing
        if use_groq and XAI_API_KEY:
            use_groq = False
            api_key = XAI_API_KEY
        elif not use_groq and GROQ_API_KEY:
            use_groq = True
            api_key = GROQ_API_KEY
        else:
            print("Both GROQ_API_KEY and XAI_API_KEY are missing!")
            return None

    endpoint = "https://api.groq.com/openai/v1/chat/completions" if use_groq else "https://api.x.ai/v1/chat/completions"
    model_name = "llama-3.3-70b-versatile" if use_groq else "grok-3"

    system_prompt = (
        "Act as an expert, world-class SEO copywriter and spiritual blogger. Write a comprehensive, highly engaging blog post on the topic provided. Strategically include LSI keywords and match search intent. Format with an exact H1, multiple H2s, H3s, and bullet points in Markdown. Use an engaging, relatable tone. CRITICAL: At the end of the article, you MUST include a '## Frequently Asked Questions' section with 3 to 5 common questions formatted exactly as H2s ending in a question mark, immediately followed by a short paragraph answering it. Do not include introductory fluff. Output raw Markdown only."
        if cluster == "blog"
        else "Act as an expert, world-class SEO copywriter. Write a comprehensive 600-word highly engaging article on the topic provided. Strategically naturally include LSI keywords and match search intent. Format with an exact H1, multiple H2s, H3s, and bullet points in Markdown. CRITICAL: At the end of the article, you MUST include a '## Frequently Asked Questions' section with 3 to 5 common questions formatted exactly as H2s ending in a question mark, immediately followed by a short paragraph answering it. Do not include introductory fluff. Output raw Markdown only."
    )

    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}"
    }

    payload = {
        "model": model_name,
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": f"Topic: {topic}"}
        ],
        "temperature": 0.7
    }

    try:
        response = requests.post(endpoint, headers=headers, json=payload, timeout=60)
        if response.status_code == 429:
            print(f"[{threading.current_thread().name}] [Rate Limit Hit] Need to back off...")
            return "RATE_LIMIT"
        response.raise_for_status()
        data = response.json()
        return data['choices'][0]['message']['content'].strip()
    except Exception as e:
        print(f"[{threading.current_thread().name}] [Generation Request Error ({model_name})] {e}")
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
        "failureReason": failure_reason,
        "cluster": cluster
    }

    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {CRON_SECRET}"
    }

    try:
        res = requests.post(url, headers=headers, json=payload, timeout=30)
        res.raise_for_status()
        print(f"[{threading.current_thread().name}] ✅ Successfully ingested ({cluster}): {slug}")
        return True
    except Exception as e:
        print(f"[{threading.current_thread().name}] ❌ [Ingestion Error for {slug}] {e}")
        return False

def process_keyword(redis_client, backoff_state):
    """Worker function for a single thread to process one keyword."""
    try:
        # Check cluster queue first, then fallback to legacy queue
        keyword = redis_client.rpop(CLUSTER_QUEUE_KEY)
        active_queue = CLUSTER_QUEUE_KEY
        if not keyword:
            keyword = redis_client.rpop(LEGACY_QUEUE_KEY)
            active_queue = LEGACY_QUEUE_KEY

        if not keyword:
            return False  # Both queues empty
            
        # Determine model
        model_choice = "groq"
        try:
            stored_model = redis_client.get("os:pseo_model")
            if stored_model in ["xai", "groq"]:
                model_choice = stored_model
        except Exception:
            pass

        print(f"\n[{threading.current_thread().name}] Processing keyword: '{keyword}' via {model_choice.upper()} (Cluster: {cluster})")
        content = generate_seo_article(keyword, model_choice)
        
        if content == "RATE_LIMIT":
            redis_client.rpush(active_queue, keyword)
            backoff_state['is_backed_off'] = True
            backoff_state['until'] = time.time() + 60
            print(f"[{threading.current_thread().name}] ⏳ Backing off for 60 seconds due to rate limits...")
            return True
            
        if not content:
            print(f"[{threading.current_thread().name}] ⚠️ Content generation returned None for: {keyword}")
            ingest_to_nextjs(keyword, None, status="FAILED", failure_reason=f"Failed via {model_choice}")
            return True

        ingest_to_nextjs(keyword, content, status="SUCCESS")
        return True
    except Exception as e:
        print(f"[{threading.current_thread().name}] [Queue Worker Exception] {e}")
        return False

def main():
    print(f"🚀 Starting Python pSEO Infinite Generation Cluster [{cluster.upper()}]...")
    redis_client = get_redis_client()
    
    backoff_state = {
        'is_backed_off': False,
        'until': 0
    }

    with ThreadPoolExecutor(max_workers=MAX_WORKERS, thread_name_prefix="PSEO-Worker") as executor:
        while True:
            if backoff_state['is_backed_off']:
                remaining = backoff_state['until'] - time.time()
                if remaining > 0:
                    time.sleep(min(remaining, 5))
                    continue
                else:
                    backoff_state['is_backed_off'] = False

            futures = [executor.submit(process_keyword, redis_client, backoff_state) for _ in range(MAX_WORKERS)]
            results = [f.result() for f in futures]
            
            if not any(results):
                print(f"No keywords in '{CLUSTER_QUEUE_KEY}' or '{LEGACY_QUEUE_KEY}'. Sleeping for 15s...")
                time.sleep(15)
            else:
                time.sleep(2)

if __name__ == "__main__":
    main()
