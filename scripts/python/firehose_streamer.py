import asyncio
import json
import re
import os
import websockets
import asyncpraw
from redis.asyncio import Redis
from dotenv import load_dotenv

load_dotenv()

# Configuration
REDIS_URL = os.getenv("UPSTASH_REDIS_REST_URL", "").replace("https://", "rediss://") # Assuming native Redis protocol supported if using redis.asyncio, or adapt if strict REST
# Note: For Upstash with redis.asyncio, it's best to use the native Redis connection string (UPSTASH_REDIS_URL).
# If only UPSTASH_REDIS_REST_URL is available, we might need a REST client, but `redis.asyncio` expects standard redis://. 
# We'll assume the user has a valid redis URL in `REDIS_URL` or fallback to localhost for safety, but try UPSTASH_REDIS_REST_URL modified.
# Actually, Upstash provides a `redis://` or `rediss://` endpoint. 
UPSTASH_URL = os.getenv("UPSTASH_REDIS_URL", os.getenv("UPSTASH_REDIS_REST_URL", "").replace("https://", "rediss://"))
UPSTASH_PASS = os.getenv("UPSTASH_REDIS_REST_TOKEN", "") # Password is often the token

QUEUE_KEY = "swytch:live_intent_queue"
BSKY_JETSTREAM_URL = "wss://jetstream2.us-east.bsky.network/subscribe?wantedCollections=app.bsky.feed.post"

# Compile highly-optimized Intent Filter Regex
INTENT_PATTERNS = {
    90: re.compile(r"(?i)\b(hire|buy|pay|purchasing)\b.*?(tarot|book|reading|website|author)"),
    60: re.compile(r"(?i)\b(recommend|looking for|searching for)\b.*?(tarot|book|reading|website|author)"),
    30: re.compile(r"(?i)\b(how to|anyone know|where can i)\b.*?(tarot|book|reading|website|author)")
}

async def get_redis_client():
    if "rediss://" in UPSTASH_URL:
        # It's an Upstash rediss URL. We need to pass the token as password.
        return Redis.from_url(UPSTASH_URL, password=UPSTASH_PASS, decode_responses=True)
    return Redis.from_url("redis://localhost:6379", decode_responses=True)

def score_intent(text: str):
    """Scores intent based on Regex weightings."""
    for score, pattern in INTENT_PATTERNS.items():
        match = pattern.search(text)
        if match:
            # Extract basic topic from the match
            topic = match.group(2).lower()
            return score, topic
    return 0, None

async def buffer_to_redis(redis_client, source, author_id, text, url, score, topic):
    """Asynchronously pushes the structured JSON payload to Upstash Redis."""
    payload = {
        "source": source,
        "author_id": author_id,
        "text": text,
        "url": url,
        "intentScore": score,
        "topic": topic
    }
    
    try:
        await redis_client.lpush(QUEUE_KEY, json.dumps(payload))
        print(f"[INTENT CAUGHT] [{source}] Score: {score} | Topic: {topic} | Author: {author_id}")
    except Exception as e:
        print(f"[Redis Error]: {e}")

async def stream_bluesky(redis_client):
    """Connects to Bluesky Jetstream and processes real-time posts."""
    print("[Bluesky] Connecting to Jetstream...")
    backoff = 1
    
    while True:
        try:
            async with websockets.connect(BSKY_JETSTREAM_URL) as websocket:
                print("[Bluesky] Connected.")
                backoff = 1 # reset backoff
                async for message in websocket:
                    data = json.loads(message)
                    
                    if data.get("kind") == "commit" and data["commit"]["collection"] == "app.bsky.feed.post":
                        record = data["commit"]["record"]
                        text = record.get("text", "")
                        
                        score, topic = score_intent(text)
                        if score > 0:
                            author_did = data.get("did", "")
                            # Constructing a generic URL since Jetstream doesn't provide exact post URL cleanly without parsing rkey
                            rkey = data["commit"]["rkey"]
                            url = f"https://bsky.app/profile/{author_did}/post/{rkey}"
                            
                            await buffer_to_redis(redis_client, "bluesky", author_did, text, url, score, topic)
                            
        except websockets.ConnectionClosed:
            print(f"[Bluesky] Disconnected. Reconnecting in {backoff}s...")
        except Exception as e:
            print(f"[Bluesky Error] {e}. Reconnecting in {backoff}s...")
        
        await asyncio.sleep(backoff)
        backoff = min(backoff * 2, 60) # Exponential backoff up to 60s

async def stream_reddit(redis_client):
    """Monitors live Reddit comments across target subreddits using asyncpraw."""
    print("[Reddit] Initializing async stream...")
    
    # Requires valid REDDIT_CLIENT_ID, REDDIT_CLIENT_SECRET, REDDIT_USER_AGENT in .env
    client_id = os.getenv("REDDIT_CLIENT_ID")
    client_secret = os.getenv("REDDIT_CLIENT_SECRET")
    user_agent = os.getenv("REDDIT_USER_AGENT", "SwytchIntentBot/1.0")

    if not client_id or not client_secret:
        print("[Reddit] Missing API credentials. Skipping Reddit stream.")
        return

    try:
        reddit = asyncpraw.Reddit(
            client_id=client_id,
            client_secret=client_secret,
            user_agent=user_agent
        )
        
        subreddit = await reddit.subreddit("tarot+books+selfpublish")
        print("[Reddit] Listening to r/tarot, r/books, r/selfpublish...")

        async for comment in subreddit.stream.comments(skip_existing=True):
            text = comment.body
            score, topic = score_intent(text)
            
            if score > 0:
                author_id = comment.author.name if comment.author else "deleted"
                url = f"https://reddit.com{comment.permalink}"
                
                await buffer_to_redis(redis_client, "reddit", author_id, text, url, score, topic)
                
    except Exception as e:
        print(f"[Reddit Error] {e}")
    finally:
        if 'reddit' in locals():
            await reddit.close()

async def main():
    print("Starting Overclocked High-Frequency Intent Ingestion Pipeline...")
    redis_client = await get_redis_client()
    
    # Run streams concurrently
    await asyncio.gather(
        stream_bluesky(redis_client),
        stream_reddit(redis_client)
    )

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("Pipeline stopped.")
