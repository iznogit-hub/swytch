/**
 * Tiered LLM Router with Automated Circuit-Breaking & Failover
 * Tier 1: Groq (llama-3.3-70b-versatile) - Ultra-fast, cost-effective copywriting & high-throughput batching.
 * Tier 2: xAI (grok-3) - Deep context, cultural awareness, and flagship/pillar long-form content.
 * Tier 3: DeepSeek (deepseek-chat) - Structured entity extraction & sentiment intelligence for Data OS.
 */

export interface ArticleGenerationOptions {
  topic: string;
  cluster: string;
  preferredModel?: 'groq' | 'xai';
}

export interface ArticleGenerationResult {
  content: string;
  modelUsed: 'groq' | 'xai';
  fallbackTriggered: boolean;
}

export class LLMRouter {
  private static readonly GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
  private static readonly XAI_API_URL = 'https://api.x.ai/v1/chat/completions';

  private static getSystemPrompt(cluster: string): string {
    return cluster === 'blog'
      ? "Act as an expert, world-class SEO copywriter and spiritual blogger. Write a comprehensive, highly engaging blog post on the topic provided. Strategically include LSI keywords and match search intent. Format with an exact H1, multiple H2s, H3s, and bullet points in Markdown. Use an engaging, relatable tone. CRITICAL: At the end of the article, you MUST include a '## Frequently Asked Questions' section with 3 to 5 common questions formatted exactly as H2s ending in a question mark, immediately followed by a short paragraph answering it. Do not include introductory fluff. Output raw Markdown only."
      : "Act as an expert, world-class SEO copywriter. Write a comprehensive 600-word highly engaging article on the topic provided. Strategically naturally include LSI keywords and match search intent. Format with an exact H1, multiple H2s, H3s, and bullet points in Markdown. CRITICAL: At the end of the article, you MUST include a '## Frequently Asked Questions' section with 3 to 5 common questions formatted exactly as H2s ending in a question mark, immediately followed by a short paragraph answering it. Do not include introductory fluff. Output raw Markdown only.";
  }

  /**
   * Generates an SEO article using the preferred LLM, with automatic failover
   * if the primary LLM is rate-limited (HTTP 429) or unavailable.
   */
  public static async generateArticle(options: ArticleGenerationOptions): Promise<ArticleGenerationResult | null> {
    const { topic, cluster, preferredModel = 'groq' } = options;
    const systemPrompt = this.getSystemPrompt(cluster);

    const primaryModel = preferredModel;
    const fallbackModel: 'groq' | 'xai' = primaryModel === 'groq' ? 'xai' : 'groq';

    // 1. Try Primary Model
    try {
      const content = await this.callModel(primaryModel, systemPrompt, `Topic: ${topic}`);
      if (content) {
        return {
          content,
          modelUsed: primaryModel,
          fallbackTriggered: false,
        };
      }
    } catch (err: any) {
      console.warn(`[LLMRouter] Primary model (${primaryModel}) failed or rate-limited: ${err.message}. Initiating failover to ${fallbackModel}...`);
    }

    // 2. Automatic Failover to Alternative Tier
    try {
      const content = await this.callModel(fallbackModel, systemPrompt, `Topic: ${topic}`);
      if (content) {
        console.log(`[LLMRouter] Failover to ${fallbackModel} succeeded for topic "${topic}".`);
        return {
          content,
          modelUsed: fallbackModel,
          fallbackTriggered: true,
        };
      }
    } catch (fallbackErr: any) {
      console.error(`[LLMRouter] Both primary (${primaryModel}) and fallback (${fallbackModel}) failed:`, fallbackErr.message);
    }

    return null;
  }

  private static async callModel(model: 'groq' | 'xai', systemPrompt: string, userPrompt: string): Promise<string | null> {
    if (model === 'groq') {
      const apiKey = process.env.GROQ_API_KEY;
      if (!apiKey) throw new Error('GROQ_API_KEY is not configured');

      const groqModel = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
      const response = await fetch(this.GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: groqModel,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Groq HTTP ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      return data.choices?.[0]?.message?.content?.trim() || null;
    } else {
      const apiKey = process.env.XAI_API_KEY;
      if (!apiKey) throw new Error('XAI_API_KEY is not configured');

      const response = await fetch(this.XAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'grok-3',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`xAI HTTP ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      return data.choices?.[0]?.message?.content?.trim() || null;
    }
  }
}
