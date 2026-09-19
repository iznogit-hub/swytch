import asyncio
import json
import os
import random
import traceback
from playwright.async_api import async_playwright
from redis.asyncio import Redis
from dotenv import load_dotenv
import requests

load_dotenv()

# Redis Setup
UPSTASH_URL = os.getenv("UPSTASH_REDIS_URL", os.getenv("UPSTASH_REDIS_REST_URL", "").replace("https://", "rediss://"))
UPSTASH_PASS = os.getenv("UPSTASH_REDIS_REST_TOKEN", "")

EXECUTION_QUEUE = "swytch:execution_queue"
PROCESSING_QUEUE = "swytch:processing_queue"
DLQ_FILE = os.path.join(os.path.dirname(__file__), "..", "..", "data", "dlq_queue.json")
PROFILE_DIR = os.path.join(os.path.dirname(__file__), "..", "..", "data", "playwright_profile")

# API Setup
NEXT_APP_URL = os.getenv("NEXT_PUBLIC_APP_URL", "http://localhost:3000")
CRON_SECRET = os.getenv("CRON_SECRET", "swytch_cron_secret_dev")

async def get_redis_client():
    if "rediss://" in UPSTASH_URL:
        return Redis.from_url(UPSTASH_URL, password=UPSTASH_PASS, decode_responses=True)
    return Redis.from_url("redis://localhost:6379", decode_responses=True)

def dump_to_dlq(payload, error_trace):
    """Dumps unrecoverable payloads to DLQ."""
    os.makedirs(os.path.dirname(DLQ_FILE), exist_ok=True)
    dlq_data = []
    if os.path.exists(DLQ_FILE):
        with open(DLQ_FILE, "r") as f:
            try:
                dlq_data = json.load(f)
            except json.JSONDecodeError:
                pass
    
    payload["error"] = error_trace
    dlq_data.append(payload)
    
    with open(DLQ_FILE, "w") as f:
        json.dump(dlq_data, f, indent=2)

def mark_permanent_failure(lead_id, reason):
    """API call to Next.js to mark lead as FAILED_PERMANENT."""
    try:
        requests.post(
            f"{NEXT_APP_URL}/api/outreach/complete",
            headers={"Authorization": f"Bearer {CRON_SECRET}", "Content-Type": "application/json"},
            json={"leadId": lead_id, "status": "FAILED_PERMANENT", "failureReason": reason}
        )
    except Exception as e:
        print(f"[Stealth Actuator] Failed to update DB for permanent failure: {e}")

async def simulate_human_typing(element, text):
    """Types characters one by one with randomized delays."""
    for char in text:
        await element.type(char, delay=random.uniform(35, 95))

async def actuate_reddit(page, url, draft_reply):
    """Playwright logic for Reddit posting."""
    await page.goto(url, wait_until="domcontentloaded")
    
    # Random initial wait
    await asyncio.sleep(random.uniform(2, 5))
    
    # Locate reply button/box - Note: Reddit's DOM changes frequently depending on UI version
    # This assumes the user is logged in and can see the reply box at the bottom of a post or a specific comment
    # In a robust production environment, multiple selector strategies are needed
    try:
        # Example for sh.reddit.com (newest UI) - trying to find a comment box
        # Often it's a contenteditable div or a text area
        reply_box = page.locator('div[contenteditable="true"], textarea[placeholder="Add a comment"]').first
        
        # Behavioral evasion
        await page.mouse.move(random.randint(100, 500), random.randint(100, 500))
        await asyncio.sleep(random.uniform(0.5, 1.5))
        
        await reply_box.click()
        await simulate_human_typing(reply_box, draft_reply)
        
        await asyncio.sleep(random.uniform(1, 2))
        
        # Find submit button
        submit_btn = page.locator('button:has-text("Comment")').first
        await submit_btn.click()
        
        # Wait for submission
        await asyncio.sleep(random.uniform(3, 5))
        
        # In a real scenario, we'd extract the permalink of the newly created comment
        # For this skeleton, we assume success and return the generic thread url
        return f"{url}#recent_comment"
        
    except Exception as e:
        raise Exception(f"Playwright Automation Failed: {str(e)}")

async def process_payload(payload_str, redis_client, browser_context):
    """Processes a single payload from the queue."""
    payload = json.loads(payload_str)
    lead_id = payload["leadId"]
    url = payload["postUrl"]
    draft_reply = payload["draftReply"]
    source = payload["source"]
    
    print(f"[Stealth Actuator] Processing Lead: {lead_id} | Source: {source}")
    
    retry_count = 0
    max_retries = 3
    
    while retry_count < max_retries:
        page = await browser_context.new_page()
        
        # Anti-Bot Evasion - Strip webdriver flag
        await page.add_init_script("Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
        
        try:
            posted_url = None
            if source == "reddit":
                posted_url = await actuate_reddit(page, url, draft_reply)
            else:
                # Placeholder for bluesky or other sources
                raise Exception(f"Unsupported source for automated posting: {source}")
            
            print(f"[Stealth Actuator] Successfully posted for {lead_id}")
            
            # Post completion to API
            requests.post(
                f"{NEXT_APP_URL}/api/outreach/complete",
                headers={"Authorization": f"Bearer {CRON_SECRET}", "Content-Type": "application/json"},
                json={"leadId": lead_id, "postedCommentUrl": posted_url, "status": "POSTED"}
            )
            
            # Remove from processing queue on success
            await redis_client.lrem(PROCESSING_QUEUE, 0, payload_str)
            
            # Jitter cooldown post-submission
            cooldown = random.uniform(20, 50)
            print(f"[Stealth Actuator] Cooldown active for {cooldown:.2f} seconds...")
            await asyncio.sleep(cooldown)
            
            await page.close()
            return # Success
            
        except Exception as e:
            retry_count += 1
            print(f"[Stealth Actuator] Error on attempt {retry_count}: {e}")
            await page.close()
            await asyncio.sleep(random.uniform(5, 10))
            
    # Unrecoverable Failure
    print(f"[Stealth Actuator] Unrecoverable failure for {lead_id}. Moving to DLQ.")
    dump_to_dlq(payload, traceback.format_exc())
    mark_permanent_failure(lead_id, "Max retries exceeded during Playwright automation.")
    await redis_client.lrem(PROCESSING_QUEUE, 0, payload_str)

async def main():
    print("[Stealth Actuator] Starting Daemon...")
    redis_client = await get_redis_client()
    
    os.makedirs(PROFILE_DIR, exist_ok=True)
    headless_mode = os.getenv("PLAYWRIGHT_HEADLESS", "true").lower() == "true"
    
    async with async_playwright() as p:
        print("[Stealth Actuator] Launching Chromium persistent context...")
        browser_context = await p.chromium.launch_persistent_context(
            user_data_dir=PROFILE_DIR,
            headless=headless_mode,
            viewport={"width": 1280, "height": 720},
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        )
        
        print("[Stealth Actuator] Listening on BLMOVE for swytch:execution_queue -> swytch:processing_queue")
        
        while True:
            try:
                # Atomic transfer from execution queue to processing queue
                # Block for up to 60 seconds (0 means forever, but 60s allows loop interruption check)
                payload_str = await redis_client.blmove(
                    EXECUTION_QUEUE, 
                    PROCESSING_QUEUE, 
                    src_pos="RIGHT", 
                    dest_pos="LEFT", 
                    timeout=60
                )
                
                if payload_str:
                    await process_payload(payload_str, redis_client, browser_context)
                    
            except Exception as e:
                print(f"[Stealth Actuator] Queue Loop Error: {e}")
                await asyncio.sleep(5)

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("[Stealth Actuator] Shutdown gracefully.")
