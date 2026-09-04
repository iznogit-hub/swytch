import { Redis } from "@upstash/redis";

// 1. Production Upstash Configuration
const redisUrl = process.env.UPSTASH_REDIS_REST_URL || "https://upstash-swytch.io";
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || "prod_token_vault_key";

// 2. Export the Client
export const redis = new Redis({
  url: redisUrl,
  token: redisToken,
});