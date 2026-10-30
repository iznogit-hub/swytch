import { Redis } from "@upstash/redis";

const REJECTED_URLS = new Set(["https://upstash-placeholder.io"]);
const REJECTED_TOKENS = new Set(["prod_token_vault_key"]);

function credentials() {
  return {
    url: process.env.UPSTASH_REDIS_REST_URL?.trim() ?? "",
    token: process.env.UPSTASH_REDIS_REST_TOKEN?.trim() ?? "",
  };
}

/** True only when real Upstash credentials are present. Stand-in values do not count. */
export function redisConfigured(): boolean {
  const { url, token } = credentials();
  if (!url || !token) return false;
  if (REJECTED_URLS.has(url) || REJECTED_TOKENS.has(token)) return false;
  if (!url.startsWith("https://")) return false;
  return true;
}

export function getRedis(): Redis | null {
  if (!redisConfigured()) return null;
  const { url, token } = credentials();
  return new Redis({ url, token });
}

/**
 * Callers that still import `redis` fail closed.
 * There is no silent stand-in client, and a health check must not treat this as connected.
 */
export const redis: Redis = new Proxy({} as Redis, {
  get(_target, prop) {
    const client = getRedis();
    if (!client) {
      throw new Error("Upstash Redis is not configured. Refusing stand-in credentials.");
    }
    const value = Reflect.get(client, prop, client) as unknown;
    return typeof value === "function" ? (value as (...args: unknown[]) => unknown).bind(client) : value;
  },
});
