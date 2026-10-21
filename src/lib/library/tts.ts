export function narrateConfigured(): boolean {
  const url = process.env.TTS_API_URL?.trim() ?? "";
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Pluggable server voice. The browser Web Speech API is the default.
 * When TTS_API_URL is set, this POSTs `{ text, lang }` and expects audio bytes
 * or JSON `{ url }` / `{ audioBase64 }`. TTS_API_KEY is sent as a bearer token when present.
 */
export async function synthesizeSpeech(text: string, lang: string): Promise<
  | { mode: "audio"; contentType: string; bytes: Uint8Array }
  | { mode: "url"; url: string }
  | { mode: "browser"; reason: string }
> {
  const endpoint = process.env.TTS_API_URL?.trim();
  if (!endpoint || !narrateConfigured()) return { mode: "browser", reason: "TTS_API_URL is not set." };
  const headers: Record<string, string> = { "Content-Type": "application/json", Accept: "audio/*, application/json" };
  const key = process.env.TTS_API_KEY?.trim();
  if (key) headers.Authorization = `Bearer ${key}`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify({ text: text.slice(0, 1500), lang }),
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) return { mode: "browser", reason: "The hall voice did not answer." };
  const type = response.headers.get("content-type") || "";
  if (type.includes("json")) {
    const payload = (await response.json().catch(() => null)) as { url?: string; audioBase64?: string } | null;
    if (payload?.url && /^https:/.test(payload.url)) return { mode: "url", url: payload.url };
    if (payload?.audioBase64) {
      return { mode: "audio", contentType: "audio/mpeg", bytes: Buffer.from(payload.audioBase64, "base64") };
    }
    return { mode: "browser", reason: "The hall voice returned nothing playable." };
  }
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.byteLength === 0) return { mode: "browser", reason: "The hall voice returned silence." };
  return { mode: "audio", contentType: type || "audio/mpeg", bytes };
}
