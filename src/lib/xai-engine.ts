const XAI_API_KEY = process.env.XAI_API_KEY;

export class XAIEngine {
  static async generateText(systemPrompt: string, userPrompt: string): Promise<string> {
    if (!XAI_API_KEY) throw new Error('XAI_API_KEY is not configured.');

    const res = await fetch('https://api.x.ai/v1/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${XAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'grok-4.6',
        input: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ]
      }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      throw new Error(`xAI generateText error: ${errorData?.error?.message || res.statusText}`);
    }

    const data = await res.json();
    // Some endpoints wrap in .message, others in .response or .text depending on standard OpenAI compatibility vs strict xAI
    if (data.choices && data.choices[0] && data.choices[0].message) {
      return data.choices[0].message.content;
    }
    return data.message?.content || data.response?.content || data.text || JSON.stringify(data);
  }

  static async generateTextJSON(systemPrompt: string, userPrompt: string): Promise<any> {
    const text = await this.generateText(systemPrompt, userPrompt);
    try {
      const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```\n([\s\S]*?)\n```/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[1]);
      }
      return JSON.parse(text);
    } catch (e) {
      console.error('[XAIEngine] Failed to parse JSON', text);
      throw new Error('Failed to parse xAI response as JSON.');
    }
  }

  static async generateImage(prompt: string): Promise<string> {
    if (!XAI_API_KEY) throw new Error('XAI_API_KEY is not configured.');

    const res = await fetch('https://api.x.ai/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${XAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'grok-imagine-image-quality',
        prompt: prompt
      }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      throw new Error(`xAI generateImage error: ${errorData?.error?.message || res.statusText}`);
    }

    const data = await res.json();
    return data.data?.[0]?.url || data.url || '';
  }

  static async generateVideo(prompt: string): Promise<string> {
    if (!XAI_API_KEY) throw new Error('XAI_API_KEY is not configured.');

    // 1. Start generation
    const startRes = await fetch('https://api.x.ai/v1/videos/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${XAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'grok-imagine-video',
        prompt: prompt
      }),
    });

    if (!startRes.ok) {
      throw new Error(`xAI video start error: ${startRes.statusText}`);
    }
    const startData = await startRes.json();
    const requestId = startData.request_id;

    if (!requestId) {
      throw new Error('xAI video start returned no request_id.');
    }

    // 2. Poll until done
    let attempts = 0;
    while (attempts < 60) { // Max 5 minutes (60 * 5s)
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      const pollRes = await fetch(`https://api.x.ai/v1/videos/${requestId}`, {
        headers: {
          Authorization: `Bearer ${XAI_API_KEY}`,
        }
      });
      
      const pollData = await pollRes.json();
      if (pollData.status === 'done') {
        return pollData.video?.url || '';
      }
      if (pollData.status === 'failed' || pollData.status === 'expired') {
        throw new Error(`xAI video generation failed: ${pollData.status}`);
      }
      
      attempts++;
    }
    
    throw new Error('xAI video generation timed out.');
  }

  static async generateSpeech(text: string, voiceId: string = 'eve'): Promise<Buffer> {
    if (!XAI_API_KEY) throw new Error('XAI_API_KEY is not configured.');

    const res = await fetch('https://api.x.ai/v1/tts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${XAI_API_KEY}`,
      },
      body: JSON.stringify({
        text: text,
        voice_id: voiceId,
        language: 'en'
      }),
    });

    if (!res.ok) {
      throw new Error(`xAI generateSpeech error: ${res.statusText}`);
    }

    const arrayBuffer = await res.arrayBuffer();
    return Buffer.from(arrayBuffer);
  }
}
