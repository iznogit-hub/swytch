import os
import requests
import time
import json
from dotenv import load_dotenv
from redis import Redis

load_dotenv()

UPSTASH_URL = os.getenv("UPSTASH_REDIS_REST_URL", "").replace("https://", "rediss://")
UPSTASH_PASS = os.getenv("UPSTASH_REDIS_REST_TOKEN", "")

# Queue Name
QUEUE_KEY = "os:pseo_keyword_queue"

def get_redis_client():
    if "rediss://" in UPSTASH_URL:
        return Redis.from_url(UPSTASH_URL, password=UPSTASH_PASS, decode_responses=True)
    return Redis.from_url("redis://localhost:6379", decode_responses=True)

def mine_google_autocomplete(seed_keyword):
    """Mines long-tail questions from Google Autocomplete API."""
    url = f"http://suggestqueries.google.com/complete/search?client=chrome&q={requests.utils.quote(seed_keyword)}"
    try:
        response = requests.get(url, timeout=5)
        data = response.json()
        if len(data) > 1 and isinstance(data[1], list):
            return data[1]
    except Exception as e:
        print(f"[Google Autocomplete Error] {e}")
    return []

def generate_combinatorial_keywords():
    """Generates massive amounts of keywords using combinations."""
    tarot_cards = [
        "The Fool", "The Magician", "The High Priestess", "The Empress", "The Emperor",
        "The Hierophant", "The Lovers", "The Chariot", "Strength", "The Hermit",
        "Wheel of Fortune", "Justice", "The Hanged Man", "Death", "Temperance",
        "The Devil", "The Tower", "The Star", "The Moon", "The Sun",
        "Judgement", "The World",
        # Wands
        "Ace of Wands", "Two of Wands", "Three of Wands", "Four of Wands", "Five of Wands",
        "Six of Wands", "Seven of Wands", "Eight of Wands", "Nine of Wands", "Ten of Wands",
        "Page of Wands", "Knight of Wands", "Queen of Wands", "King of Wands",
        # Cups
        "Ace of Cups", "Two of Cups", "Three of Cups", "Four of Cups", "Five of Cups",
        "Six of Cups", "Seven of Cups", "Eight of Cups", "Nine of Cups", "Ten of Cups",
        "Page of Cups", "Knight of Cups", "Queen of Cups", "King of Cups",
        # Swords
        "Ace of Swords", "Two of Swords", "Three of Swords", "Four of Swords", "Five of Swords",
        "Six of Swords", "Seven of Swords", "Eight of Swords", "Nine of Swords", "Ten of Swords",
        "Page of Swords", "Knight of Swords", "Queen of Swords", "King of Swords",
        # Pentacles
        "Ace of Pentacles", "Two of Pentacles", "Three of Pentacles", "Four of Pentacles", "Five of Pentacles",
        "Six of Pentacles", "Seven of Pentacles", "Eight of Pentacles", "Nine of Pentacles", "Ten of Pentacles",
        "Page of Pentacles", "Knight of Pentacles", "Queen of Pentacles", "King of Pentacles"
    ]
    
    contexts = [
        "meaning in love", "meaning in career", "meaning for finances",
        "reversed meaning", "upright meaning", "yes or no",
        "as a person", "as feelings", "advice", "outcome",
        "in a future position", "in a past position", "health meaning"
    ]
    
    zodiac_signs = [
        "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
        "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
    ]

    generated = set()
    
    # 1. Base card + context (78 * 13 = 1,014)
    for card in tarot_cards:
        for context in contexts:
            generated.add(f"{card} tarot card {context}")
            
    # 2. Card + Card combinations (78 * 78 = 6,084)
    for card1 in tarot_cards:
        for card2 in tarot_cards:
            if card1 != card2:
                generated.add(f"{card1} and {card2} tarot combination")
                
    # 3. Card + Zodiac sign (78 * 12 = 936)
    for card in tarot_cards:
        for sign in zodiac_signs:
            generated.add(f"{card} tarot card {sign} meaning")
            
    # 4. "How to read" specific queries (78)
    for card in tarot_cards:
        generated.add(f"How to read the {card} tarot card")

    return list(generated)

def main():
    print("🚀 Starting pSEO Mass Seeder for 15k+ Pages...")
    redis_client = get_redis_client()
    
    print("Generating combinatorial keywords...")
    combinatorial_kws = generate_combinatorial_keywords()
    print(f"Generated {len(combinatorial_kws)} unique combinatorial keywords.")
    
    seeds = ["tarot", "tarot reading spread", "love tarot"]
    visited = set()
    collected_keywords = set(combinatorial_kws)
    
    MAX_KEYWORDS = 15000 # Scaling up to 15,000!
    
    print(f"Targeting {MAX_KEYWORDS} high-intent long-tail keywords...")
    
    for seed in seeds:
        if len(collected_keywords) >= MAX_KEYWORDS:
            break
            
        print(f"Mining seed: {seed}")
        results = mine_google_autocomplete(seed)
        visited.add(seed)
        
        for res in results:
            if len(collected_keywords) >= MAX_KEYWORDS:
                break
            if res not in visited and res not in collected_keywords:
                collected_keywords.add(res)
                
        time.sleep(1) # Be nice to Google
        
        # Recursively mine the results
        for deeper_seed in list(results):
            if len(collected_keywords) >= MAX_KEYWORDS:
                break
            if deeper_seed not in visited:
                print(f"  ↳ Deep mining: {deeper_seed}")
                deep_results = mine_google_autocomplete(deeper_seed)
                visited.add(deeper_seed)
                for res in deep_results:
                    if len(collected_keywords) >= MAX_KEYWORDS:
                        break
                    if res not in visited and res not in collected_keywords:
                        collected_keywords.add(res)
                time.sleep(1)

    print(f"\n✅ Collected {len(collected_keywords)} keywords. Pushing to Redis queue ({QUEUE_KEY})...")
    
    added = 0
    # Process in batches to avoid Redis memory spikes
    batch_size = 1000
    keywords_list = list(collected_keywords)
    
    for i in range(0, len(keywords_list), batch_size):
        batch = keywords_list[i:i + batch_size]
        try:
            redis_client.lpush(QUEUE_KEY, *batch)
            added += len(batch)
            print(f"Pushed batch of {len(batch)}... ({added} total)")
        except Exception as e:
            print(f"Error pushing to redis: {e}")
            break
            
    print(f"🎉 Successfully seeded {added} keywords into Upstash Redis!")
    print(f"You can now run 'python scripts/python/pseo_worker.py' to consume this queue.")

if __name__ == "__main__":
    main()
