import fs from 'fs';
import path from 'path';
import { generateText } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const xai = createOpenAI({
  apiKey: process.env.XAI_API_KEY,
  baseURL: 'https://api.x.ai/v1',
});

const DRAFTS_FILE = path.join(process.cwd(), 'data', 'social_drafts.json');

export async function generateSocialSeederDraft(topic: string, url: string, platform: 'Reddit' | 'Quora' = 'Reddit') {
  console.log(`[Social Seeder Agent] Generating ${platform} draft for: ${topic}`);

  const prompt = `Act as an authentic, highly knowledgeable user on ${platform}. 
Someone just asked a question related to: "${topic}".
Write a helpful, detailed, and non-spammy response to their question.
Naturally weave in the following link as a reference for more detailed insights: ${url}
Do not make it sound like an advertisement. It must provide genuine value first.`;

  try {
    const { text } = await generateText({
      model: xai('grok-beta'),
      prompt,
      temperature: 0.7,
    });

    const draft = {
      id: Date.now().toString(),
      platform,
      topic,
      targetUrl: url,
      content: text,
      status: 'PENDING_REVIEW',
      generatedAt: new Date().toISOString(),
    };

    // Ensure data directory exists
    const dataDir = path.dirname(DRAFTS_FILE);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // Append to JSON file
    let existingDrafts = [];
    if (fs.existsSync(DRAFTS_FILE)) {
      existingDrafts = JSON.parse(fs.readFileSync(DRAFTS_FILE, 'utf-8'));
    }
    
    existingDrafts.push(draft);
    fs.writeFileSync(DRAFTS_FILE, JSON.stringify(existingDrafts, null, 2));

    console.log(`[Social Seeder Agent] Draft saved to ${DRAFTS_FILE}`);
    return draft;

  } catch (error) {
    console.error('[Social Seeder Agent Error]:', error);
    throw error;
  }
}

// Simple CLI runner if executed directly
if (require.main === module) {
  const args = process.argv.slice(2);
  const topic = args[0] || 'The Fool and The Magician Tarot Meaning';
  const url = args[1] || 'https://loyalties.space/explore/the-fool-and-the-magician';
  const platform = (args[2] as 'Reddit' | 'Quora') || 'Reddit';

  generateSocialSeederDraft(topic, url, platform)
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}
