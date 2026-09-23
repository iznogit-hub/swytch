import asyncio
import json
import os
import random
from urllib.parse import urlparse
import httpx
from playwright.async_api import async_playwright, Page, BrowserContext

API_BASE_URL = os.environ.get('API_BASE_URL') or os.environ.get('NEXT_PUBLIC_APP_URL') or 'http://localhost:3000'
INGESTION_URL = f"{API_BASE_URL}/api/ingest"
TARGETS_URL = f"{API_BASE_URL}/api/targets"
INGESTION_TOKEN = os.environ.get('INGESTION_TOKEN', '')

async def extract_content(page: Page) -> str:
    """Extract raw text from <article> or fallback to <body>."""
    try:
        # Try finding article tag first
        article = await page.locator('article').first
        if await article.count() > 0:
            return await article.inner_text()
        
        # Fallback to body
        body = await page.locator('body').first
        if await body.count() > 0:
            return await body.inner_text()
            
    except Exception as e:
        print(f"Error extracting content: {e}")
    
    return ""

async def post_to_ingest(client: httpx.AsyncClient, payload: dict, max_retries: int = 3):
    """Post data to the ingestion API with exponential backoff."""
    for attempt in range(max_retries):
        try:
            headers = {"Authorization": f"Bearer {INGESTION_TOKEN}"} if INGESTION_TOKEN else {}
            response = await client.post(INGESTION_URL, json=payload, headers=headers, timeout=10.0)
            if response.status_code == 202:
                print(f"Successfully ingested: {payload['sourceUrl']}")
                return True
            elif response.status_code == 429 or response.status_code >= 500:
                print(f"Server responded with {response.status_code}. Retrying...")
            else:
                print(f"Failed with status: {response.status_code}. Response: {response.text}")
                return False
        except httpx.RequestError as e:
            print(f"Request error on attempt {attempt + 1}: {e}")
            
        # Exponential backoff
        backoff_time = (2 ** attempt) + random.uniform(0, 1)
        print(f"Waiting {backoff_time:.2f}s before retry...")
        await asyncio.sleep(backoff_time)
        
    print(f"Failed to ingest {payload['sourceUrl']} after {max_retries} attempts.")
    return False

async def fetch_targets(client: httpx.AsyncClient) -> list:
    """Fetch active target URLs from the API."""
    try:
        response = await client.get(TARGETS_URL, timeout=10.0)
        if response.status_code == 200:
            data = response.json()
            return data.get('targets', [])
        print(f"Failed to fetch targets: {response.status_code}")
    except Exception as e:
        print(f"Error fetching targets: {e}")
    return []

async def main():
    print("Starting Stealth Collector...")
    async with async_playwright() as p:
        # Launch Chromium with stealth-like arguments
        browser = await p.chromium.launch(
            headless=True,
            args=[
                '--disable-blink-features=AutomationControlled',
                '--disable-features=IsolateOrigins,site-per-process',
                '--window-size=1920,1080',
            ]
        )
        
        context = await browser.new_context(
            user_agent='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
            viewport={'width': 1920, 'height': 1080},
            device_scale_factor=1,
            has_touch=False,
            is_mobile=False
        )
        
        # Adding a stealth init script to hide Playwright execution
        await context.add_init_script("""
            Object.defineProperty(navigator, 'webdriver', {
                get: () => undefined
            });
        """)
        
        page = await context.new_page()
        
        async with httpx.AsyncClient() as client:
            while True:
                targets = await fetch_targets(client)
                
                if not targets:
                    print("No targets found in the API. Sleeping for 60 seconds...")
                    await asyncio.sleep(60)
                    continue
                    
                print(f"Loaded {len(targets)} targets from API. Beginning scrape cycle...")
                
                for url in targets:
                    print(f"Scraping {url}...")
                    try:
                        await page.goto(url, wait_until='domcontentloaded', timeout=30000)
                        
                        # Human-like delay
                        await asyncio.sleep(random.uniform(1.5, 4.0))
                        
                        # Scroll down to trigger lazy loading if needed
                        await page.evaluate("window.scrollTo(0, document.body.scrollHeight/2)")
                        await asyncio.sleep(random.uniform(0.5, 1.5))
                        
                        raw_text = await extract_content(page)
                        
                        if not raw_text.strip():
                            print(f"Skipping {url}: No text extracted.")
                            continue
                            
                        payload = {
                            "sourceUrl": url,
                            "rawText": raw_text.strip(),
                            "timestamp": asyncio.get_event_loop().time()
                        }
                        
                        await post_to_ingest(client, payload)
                        
                    except Exception as e:
                        print(f"Error processing {url}: {e}")
                        
                    # Delay between URLs
                    await asyncio.sleep(random.uniform(2.0, 5.0))
                
            print("Cycle complete. Waiting before next cycle...")
            await asyncio.sleep(15)
                
        await browser.close()
        
if __name__ == "__main__":
    asyncio.run(main())
