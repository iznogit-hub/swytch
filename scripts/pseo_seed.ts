import { Redis } from '@upstash/redis';
import 'dotenv/config';

// Initialize Redis
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

const args = process.argv.slice(2);
const clusterArg = args.find(a => a.startsWith('--cluster='));
const cluster = clusterArg ? clusterArg.split('=')[1] : 'explore';

const QUEUE_KEY = `os:pseo_keyword_queue_${cluster}`;

async function mineGoogleAutocomplete(seedKeyword: string): Promise<string[]> {
  const url = `http://suggestqueries.google.com/complete/search?client=chrome&q=${encodeURIComponent(seedKeyword)}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.length > 1 && Array.isArray(data[1])) {
      return data[1];
    }
  } catch (error) {
    console.error(`[Google Autocomplete Error]`, error);
  }
  return [];
}

function generateCombinatorialKeywords(): string[] {
  const tarotCards = [
    "The Fool", "The Magician", "The High Priestess", "The Empress", "The Emperor",
    "The Hierophant", "The Lovers", "The Chariot", "Strength", "The Hermit",
    "Wheel of Fortune", "Justice", "The Hanged Man", "Death", "Temperance",
    "The Devil", "The Tower", "The Star", "The Moon", "The Sun",
    "Judgement", "The World",
    "Ace of Wands", "Two of Wands", "Three of Wands", "Four of Wands", "Five of Wands",
    "Six of Wands", "Seven of Wands", "Eight of Wands", "Nine of Wands", "Ten of Wands",
    "Page of Wands", "Knight of Wands", "Queen of Wands", "King of Wands",
    "Ace of Cups", "Two of Cups", "Three of Cups", "Four of Cups", "Five of Cups",
    "Six of Cups", "Seven of Cups", "Eight of Cups", "Nine of Cups", "Ten of Cups",
    "Page of Cups", "Knight of Cups", "Queen of Cups", "King of Cups",
    "Ace of Swords", "Two of Swords", "Three of Swords", "Four of Swords", "Five of Swords",
    "Six of Swords", "Seven of Swords", "Eight of Swords", "Nine of Swords", "Ten of Swords",
    "Page of Swords", "Knight of Swords", "Queen of Swords", "King of Swords",
    "Ace of Pentacles", "Two of Pentacles", "Three of Pentacles", "Four of Pentacles", "Five of Pentacles",
    "Six of Pentacles", "Seven of Pentacles", "Eight of Pentacles", "Nine of Pentacles", "Ten of Pentacles",
    "Page of Pentacles", "Knight of Pentacles", "Queen of Pentacles", "King of Pentacles"
  ];
  
  const contexts = [
    "meaning in love", "meaning in career", "meaning for finances",
    "reversed meaning", "upright meaning", "yes or no",
    "as a person", "as feelings", "advice", "outcome",
    "in a future position", "in a past position", "health meaning"
  ];
  
  const zodiacSigns = [
    "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
    "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
  ];

  const generated = new Set<string>();
  
  // 1. Base card + context
  for (const card of tarotCards) {
    for (const context of contexts) {
      generated.add(`${card} tarot card ${context}`);
    }
  }
          
  // 2. Card + Card combinations
  for (const card1 of tarotCards) {
    for (const card2 of tarotCards) {
      if (card1 !== card2) {
        generated.add(`${card1} and ${card2} tarot combination`);
      }
    }
  }
          
  // 3. Card + Zodiac sign
  for (const card of tarotCards) {
    for (const sign of zodiacSigns) {
      generated.add(`${card} tarot card ${sign} meaning`);
    }
  }
          
  // 4. "How to read"
  for (const card of tarotCards) {
    generated.add(`How to read the ${card} tarot card`);
  }

  return Array.from(generated);
}

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function main() {
  console.log(`🚀 Starting pSEO Mass Seeder for ${cluster.toUpperCase()} Cluster...`);
  
  if (!process.env.UPSTASH_REDIS_REST_URL) {
    console.error("Missing UPSTASH_REDIS_REST_URL in environment.");
    process.exit(1);
  }

  let combinatorialKws: string[] = [];
  let seeds: string[] = [];

  if (cluster === 'blog') {
    seeds = ["tarot reading explained", "astrology and tarot", "how to read tarot cards"];
    combinatorialKws = [
      "how to read tarot cards for beginners",
      "tarot card spreads for love and relationships",
      "what is the difference between tarot and oracle cards",
      "the history of tarot reading",
      "how to connect with your tarot deck",
      "best tarot decks for beginners",
      "how to cleanse tarot cards",
      "tarot card reading myths debunked"
    ];
  } else {
    seeds = ["tarot", "tarot reading spread", "love tarot"];
    console.log("Generating combinatorial keywords...");
    combinatorialKws = generateCombinatorialKeywords();
  }

  console.log(`Generated ${combinatorialKws.length} unique combinatorial keywords.`);
  const visited = new Set<string>();
  const collectedKeywords = new Set<string>(combinatorialKws);
  
  const MAX_KEYWORDS = 15000;
  console.log(`Targeting ${MAX_KEYWORDS} high-intent long-tail keywords...`);
  
  for (const seed of seeds) {
    if (collectedKeywords.size >= MAX_KEYWORDS) break;
        
    console.log(`Mining seed: ${seed}`);
    const results = await mineGoogleAutocomplete(seed);
    visited.add(seed);
    
    for (const res of results) {
      if (collectedKeywords.size >= MAX_KEYWORDS) break;
      if (!visited.has(res) && !collectedKeywords.has(res)) {
        collectedKeywords.add(res);
      }
    }
            
    await sleep(1000); // Be nice to Google
    
    for (const deeperSeed of results) {
      if (collectedKeywords.size >= MAX_KEYWORDS) break;
      if (!visited.has(deeperSeed)) {
        console.log(`  ↳ Deep mining: ${deeperSeed}`);
        const deepResults = await mineGoogleAutocomplete(deeperSeed);
        visited.add(deeperSeed);
        for (const res of deepResults) {
          if (collectedKeywords.size >= MAX_KEYWORDS) break;
          if (!visited.has(res) && !collectedKeywords.has(res)) {
            collectedKeywords.add(res);
          }
        }
        await sleep(1000);
      }
    }
  }

  console.log(`\n✅ Collected ${collectedKeywords.size} keywords. Pushing to Redis queue (${QUEUE_KEY})...`);
  
  let added = 0;
  const batchSize = 1000;
  const keywordsList = Array.from(collectedKeywords);
  
  for (let i = 0; i < keywordsList.length; i += batchSize) {
    const batch = keywordsList.slice(i, i + batchSize);
    try {
      await redis.lpush(QUEUE_KEY, ...batch);
      added += batch.length;
      console.log(`Pushed batch of ${batch.length}... (${added} total)`);
    } catch (e) {
      console.error(`Error pushing to redis:`, e);
      break;
    }
  }
          
  console.log(`🎉 Successfully seeded ${added} keywords into Upstash Redis!`);
  console.log(`You can now run 'npm run pseo:worker' to consume this queue.`);
}

main().catch(console.error);
