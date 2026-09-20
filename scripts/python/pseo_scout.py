import os
import json
import time
import requests
from dotenv import load_dotenv

load_dotenv()

XAI_API_KEY = os.getenv("XAI_API_KEY")
NEXT_APP_URL = os.getenv("NEXT_PUBLIC_APP_URL", "http://localhost:3000")
CRON_SECRET = os.getenv("CRON_SECRET", "swytch_cron_secret_dev")

def mine_google_autocomplete(seed_keyword):
    """Mines long-tail questions from Google Autocomplete API."""
    url = f"http://suggestqueries.google.com/complete/search?client=chrome&q={requests.utils.quote(seed_keyword)}"
    try:
        response = requests.get(url)
        data = response.json()
        if len(data) > 1 and isinstance(data[1], list):
            return data[1]
    except Exception as e:
        print(f"[Google Autocomplete Error] {e}")
    return []

def mine_open_library(author_name):
    """Mines related subjects from Open Library."""
    url = f"https://openlibrary.org/search.json?author={requests.utils.quote(author_name)}&limit=5"
    try:
        response = requests.get(url)
        data = response.json()
        subjects = set()
        for doc in data.get("docs", []):
            if "subject" in doc:
                for sub in doc["subject"][:3]: # Take top 3 subjects per book
                    subjects.add(sub)
        return list(subjects)
    except Exception as e:
        print(f"[Open Library Error] {e}")
    return []

def generate_seo_article(topic):
    """Generates a 400-word SEO article using Grok (xAI)."""
    if not XAI_API_KEY:
        print("XAI_API_KEY is missing!")
        return None

    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {XAI_API_KEY}"
    }

    payload = {
        "model": "grok-beta",
        "messages": [
            {
                "role": "system",
                "content": "Act as an expert, world-class SEO copywriter. Write a comprehensive 600-word highly engaging article on the topic provided. Strategically naturally include LSI keywords and match search intent. Format with an exact H1, multiple H2s, H3s, and bullet points in Markdown. Do not include introductory fluff or 'Here is your article'. Output raw Markdown only."
            },
            {
                "role": "user",
                "content": f"Topic: {topic}"
            }
        ],
        "temperature": 0.7
    }

    try:
        response = requests.post("https://api.x.ai/v1/chat/completions", headers=headers, json=payload)
        response.raise_for_status()
        data = response.json()
        return data['choices'][0]['message']['content'].strip()
    except Exception as e:
        print(f"[xAI Generation Error] {e}")
        return None

def ingest_to_nextjs(topic, content, status="SUCCESS", failure_reason=None):
    """Pushes the generated content to the Next.js backend."""
    url = f"{NEXT_APP_URL}/api/pseo/ingest"
    
    slug = topic.lower().replace(" ", "-").replace("?", "").replace("'", "")
    seo_title = (topic[:57] + "...") if len(topic) > 60 else topic.title()
    meta_desc = content[:157] + "..." if content else "" # Naive extraction
    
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
        print(f"Successfully ingested: {slug}")
    except Exception as e:
        print(f"[Ingestion Error for {slug}] {e}")

def main():
    print("Starting Autonomous PSEO Miner Worker...")
    
    # Run once immediately, then schedule
    while True:
        try:
            # 1. Mine Keywords
            keywords = []
            
            print("Mining keywords from Google Autocomplete...")
            google_keywords = mine_google_autocomplete("tarot")
            if google_keywords:
                keywords.extend(google_keywords)
                
            print("Mining keywords from Open Library...")
            open_lib_keywords = mine_open_library("book author")
            if open_lib_keywords:
                keywords.extend(open_lib_keywords)
            
            # Filter to top 5 for daily run to conserve tokens
            keywords = keywords[:5]
            print(f"Mined {len(keywords)} keywords to process: {keywords}")

            # 2. Generate and Ingest
            for keyword in keywords:
                print(f"Generating content for: {keyword}")
                content = generate_seo_article(keyword)
                if content:
                    ingest_to_nextjs(keyword, content)
                else:
                    ingest_to_nextjs(keyword, None, status="FAILED", failure_reason="Failed to generate content via xAI")
                time.sleep(5) # Rate limit protection

            print("Worker finished cycle. Sleeping for 4 hours...")
            time.sleep(4 * 60 * 60) # Sleep for 4 hours before next run

        except Exception as e:
            print(f"[Worker Error] {e}")
            print("Restarting cycle in 5 minutes...")
            time.sleep(5 * 60)

if __name__ == "__main__":
    main()
