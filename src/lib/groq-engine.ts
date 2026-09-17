export class GroqEngine {
  private static readonly API_URL = 'https://api.groq.com/openai/v1/chat/completions';
  
  /**
   * Main text generation method utilizing Groq's high-speed inference.
   * Defaulting to llama3-70b-8192 for reasoning tasks.
   */
  public static async generateText(
    systemPrompt: string, 
    userPrompt: string, 
    model: string = 'llama3-70b-8192'
  ): Promise<string> {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      throw new Error('GROQ_API_KEY is not defined in environment variables.');
    }

    const payload = {
      model: model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 1500,
    };

    const response = await fetch(this.API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(`Groq API Error: ${errorData?.error?.message || response.statusText}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0) {
      return data.choices[0].message.content.trim();
    }

    throw new Error('Groq returned an empty response.');
  }
}
