import 'dotenv/config';
import { JSDOM } from 'jsdom';

const API_BASE_URL = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
const INGESTION_URL = `${API_BASE_URL}/api/ingest`;
const TARGETS_URL = `${API_BASE_URL}/api/targets`;
const INGESTION_TOKEN = process.env.INGESTION_TOKEN || '';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function extractContent(html: string): Promise<string> {
  try {
    const dom = new JSDOM(html);
    const document = dom.window.document;
    
    // Try finding article tag first
    const article = document.querySelector('article');
    if (article && article.textContent) {
      return article.textContent.trim();
    }
    
    // Fallback to body
    const body = document.querySelector('body');
    if (body && body.textContent) {
      // Basic cleanup to remove scripts/styles
      const scripts = body.querySelectorAll('script, style, nav, footer');
      scripts.forEach(s => s.remove());
      
      return body.textContent.trim().replace(/\s+/g, ' ');
    }
  } catch (error) {
    console.error(`Error extracting content:`, error);
  }
  
  return "";
}

async function postToIngest(payload: any, maxRetries: number = 3): Promise<boolean> {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(INGESTION_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(INGESTION_TOKEN ? { 'Authorization': `Bearer ${INGESTION_TOKEN}` } : {})
        },
        body: JSON.stringify(payload)
      });
      
      if (response.status === 202) {
        console.log(`✅ Successfully ingested: ${payload.sourceUrl}`);
        return true;
      } else if (response.status === 429 || response.status >= 500) {
        console.log(`Server responded with ${response.status}. Retrying...`);
      } else {
        const text = await response.text();
        console.log(`❌ Failed with status: ${response.status}. Response: ${text}`);
        return false;
      }
    } catch (error) {
      console.log(`Request error on attempt ${attempt + 1}:`, error);
    }
    
    // Exponential backoff
    const backoffTime = Math.pow(2, attempt) * 1000 + Math.random() * 1000;
    console.log(`Waiting ${(backoffTime/1000).toFixed(2)}s before retry...`);
    await sleep(backoffTime);
  }
  
  console.log(`❌ Failed to ingest ${payload.sourceUrl} after ${maxRetries} attempts.`);
  return false;
}

async function fetchTargets(): Promise<string[]> {
  try {
    const response = await fetch(TARGETS_URL);
    if (response.ok) {
      const data = await response.json();
      return data.targets || [];
    }
    console.log(`Failed to fetch targets: ${response.status}`);
  } catch (error) {
    console.log(`Error fetching targets:`, error);
  }
  return [];
}

async function main() {
  console.log("==================================================");
  console.log("🕵️ Starting Stealth Collector Worker (TS Native)");
  console.log("==================================================");
  
  while (true) {
    const targets = await fetchTargets();
    
    if (!targets || targets.length === 0) {
      console.log("No targets found in the API. Sleeping for 60 seconds...");
      await sleep(60000);
      continue;
    }
      
    console.log(`\n🎯 Loaded ${targets.length} targets from API. Beginning scrape cycle...`);
    
    for (const url of targets) {
      console.log(`\n🌐 Scraping ${url}...`);
      try {
        const response = await fetch(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.5'
          }
        });
        
        if (!response.ok) {
          console.log(`⚠️ Failed to fetch ${url} (HTTP ${response.status})`);
          continue;
        }

        const html = await response.text();
        
        // Human-like delay
        await sleep(1500 + Math.random() * 2500);
        
        const rawText = await extractContent(html);
        
        if (!rawText || rawText.trim() === '') {
          console.log(`⏩ Skipping ${url}: No text extracted.`);
          continue;
        }
          
        const payload = {
          sourceUrl: url,
          rawText: rawText.trim(),
          timestamp: Date.now()
        };
        
        await postToIngest(payload);
        
      } catch (error) {
        console.log(`❌ Error processing ${url}:`, error);
      }
        
      // Delay between URLs
      await sleep(2000 + Math.random() * 3000);
    }
    
    console.log("\n🔄 Cycle complete. Waiting before next cycle...");
    await sleep(15000);
  }
}

main().catch(console.error);
