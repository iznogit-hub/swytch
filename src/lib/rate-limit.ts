import { Ratelimit, type Duration } from "@upstash/ratelimit";
import { redis } from "@/lib/redis";
import { RateLimiterMemory } from "rate-limiter-flexible";

export type RateLimitType = "core" | "guestbook" | "contact" | "achievements";

// --- Configuration ---
const LIMITERS: Record<
  RateLimitType,
  { points: number; duration: Duration; blockDuration: number }
> = {
  core: { points: 20, duration: "60 s", blockDuration: 60 },
  guestbook: { points: 5, duration: "60 s", blockDuration: 60 },
  contact: { points: 3, duration: "1 h", blockDuration: 60 * 60 },

  achievements: { points: 10, duration: "60 s", blockDuration: 60 },
};

// --- Cache Containers ---
const redisLimiters = new Map<RateLimitType, Ratelimit>();
const memoryLimiters = new Map<RateLimitType, RateLimiterMemory>();

function getRedisLimiter(type: RateLimitType): Ratelimit {
  if (!redisLimiters.has(type)) {
    const config = LIMITERS[type];
    redisLimiters.set(
      type,
      new Ratelimit({
        redis: redis,
        limiter: Ratelimit.slidingWindow(config.points, config.duration),
        analytics: true,
        prefix: `@upstash/ratelimit/${type}`,
      }),
    );
  }
  return redisLimiters.get(type)!;
}

function getMemoryLimiter(type: RateLimitType): RateLimiterMemory {
  if (!memoryLimiters.has(type)) {
    const config = LIMITERS[type];
    memoryLimiters.set(
      type,
      new RateLimiterMemory({
        points: config.points,
        duration: config.blockDuration,
      }),
    );
  }
  return memoryLimiters.get(type)!;
}

export async function checkRateLimit(
  identifier: string,
  type: RateLimitType = "core",
) {
  // 1. BYPASS: Check for CI/Test environment
  if (process.env.SKIP_RATE_LIMIT === "true" && identifier !== "6.6.6.6") {
    return;
  }

  const isProductionRedis =
    !!process.env.UPSTASH_REDIS_REST_URL &&
    !!process.env.UPSTASH_REDIS_REST_TOKEN;

  try {
    if (isProductionRedis) {
      // --- REDIS MODE ---
      const limiter = getRedisLimiter(type);
      const { success, reset } = await limiter.limit(identifier);

      if (!success) {
        const now = Date.now();
        const retryAfter = Math.ceil((reset - now) / 1000);
        throw new Error(`Rate limit exceeded. Try again in ${retryAfter}s.`);
      }
    } else {
      // --- MEMORY MODE ---
      const limiter = getMemoryLimiter(type);
      await limiter.consume(identifier);
    }
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.startsWith("Rate limit exceeded")
    ) {
      throw error;
    }
    throw new Error("Rate limit exceeded. Please try again later.");
  }
}

/**
 * ==============================================================================
 * DYNAMIC META RATE-LIMIT GOVERNOR & LEAKY BUCKET LIMITER
 * ==============================================================================
 */

export class MetaRateLimitExceededError extends Error {
  public readonly usagePercent: number;
  public readonly retryAfterMs: number;

  constructor(usagePercent: number, retryAfterMs = 60000, message?: string) {
    super(
      message ||
        `CRITICAL: Meta Graph API usage at ${usagePercent}%, exceeding safe 95% ceiling. Workers paused to avoid 24-hour ban.`
    );
    this.name = 'MetaRateLimitExceededError';
    this.usagePercent = usagePercent;
    this.retryAfterMs = retryAfterMs;
  }
}

export interface MetaUsageReport {
  callCountPercent: number;
  cpuPercent: number;
  totalTimePercent: number;
  maxUsagePercent: number;
  shouldThrottle: boolean;
  backoffMs: number;
  businessUseCase?: any;
}

/**
 * Parses X-App-Usage and X-Business-Use-Case-Usage headers from Meta Graph API responses.
 * Enforces adaptive backoff if usage exceeds 85%, and throws MetaRateLimitExceededError if >= 95%.
 */
export function parseMetaUsageHeaders(
  headers: Headers | Record<string, string | null | undefined>
): MetaUsageReport {
  let appUsageRaw: string | null = null;
  let bucRaw: string | null = null;

  if (headers && typeof (headers as any).get === 'function') {
    appUsageRaw = (headers as Headers).get('x-app-usage') || (headers as Headers).get('X-App-Usage');
    bucRaw =
      (headers as Headers).get('x-business-use-case-usage') ||
      (headers as Headers).get('X-Business-Use-Case-Usage');
  } else if (headers && typeof headers === 'object') {
    const map = headers as Record<string, string | null | undefined>;
    appUsageRaw = map['x-app-usage'] || map['X-App-Usage'] || null;
    bucRaw = map['x-business-use-case-usage'] || map['X-Business-Use-Case-Usage'] || null;
  }

  let callCountPercent = 0;
  let cpuPercent = 0;
  let totalTimePercent = 0;

  if (appUsageRaw) {
    try {
      const parsed = typeof appUsageRaw === 'string' ? JSON.parse(appUsageRaw) : appUsageRaw;
      callCountPercent = Number(parsed.call_count || 0);
      cpuPercent = Number(parsed.total_cputime || 0);
      totalTimePercent = Number(parsed.total_time || 0);
    } catch {}
  }

  let bucUsage: any = null;
  if (bucRaw) {
    try {
      bucUsage = typeof bucRaw === 'string' ? JSON.parse(bucRaw) : bucRaw;
      if (typeof bucUsage === 'object' && bucUsage !== null) {
        for (const key of Object.keys(bucUsage)) {
          const arr = bucUsage[key];
          if (Array.isArray(arr)) {
            for (const item of arr) {
              if (item.call_count) callCountPercent = Math.max(callCountPercent, Number(item.call_count));
              if (item.total_cputime) cpuPercent = Math.max(cpuPercent, Number(item.total_cputime));
              if (item.total_time) totalTimePercent = Math.max(totalTimePercent, Number(item.total_time));
            }
          }
        }
      }
    } catch {}
  }

  const maxUsagePercent = Math.max(callCountPercent, cpuPercent, totalTimePercent);

  // If usage >= 95%, pause queue workers to prevent 24-hour freeze
  if (maxUsagePercent >= 95) {
    throw new MetaRateLimitExceededError(maxUsagePercent, 60000);
  }

  const shouldThrottle = maxUsagePercent >= 85;
  let backoffMs = 0;
  if (shouldThrottle) {
    // Linear / exponential ramp between 5,000ms (at 85%) and 60,000ms (at 94%)
    const factor = Math.min(1, Math.max(0, (maxUsagePercent - 85) / 10));
    backoffMs = Math.round(5000 + factor * 55000);
  }

  return {
    callCountPercent,
    cpuPercent,
    totalTimePercent,
    maxUsagePercent,
    shouldThrottle,
    backoffMs,
    businessUseCase: bucUsage,
  };
}

/**
 * Sliding window per token/tenant:
 * - Standard endpoints: max 200 requests per rolling 60-minute window
 * - Publishing actions: max 25 publishing actions per rolling 24-hour day
 */
interface TenantTokenRecord {
  standardTimestamps: number[];
  publishingTimestamps: number[];
}

const TENANT_RATE_LIMIT_STORE = new Map<string, TenantTokenRecord>();

export function checkTenantRateLimit(
  tenantOrToken: string,
  actionType: 'standard' | 'publishing' = 'standard'
): { allowed: boolean; remaining: number; resetTimeMs: number; limit: number } {
  const now = Date.now();
  let record = TENANT_RATE_LIMIT_STORE.get(tenantOrToken);
  if (!record) {
    record = { standardTimestamps: [], publishingTimestamps: [] };
    TENANT_RATE_LIMIT_STORE.set(tenantOrToken, record);
  }

  if (actionType === 'publishing') {
    const windowMs = 24 * 60 * 60 * 1000;
    record.publishingTimestamps = record.publishingTimestamps.filter((t) => now - t < windowMs);
    const limit = 25;
    const allowed = record.publishingTimestamps.length < limit;
    if (allowed) {
      record.publishingTimestamps.push(now);
    }
    const remaining = Math.max(0, limit - record.publishingTimestamps.length);
    const oldest = record.publishingTimestamps[0] || now;
    const resetTimeMs = oldest + windowMs;
    return { allowed, remaining, resetTimeMs, limit };
  } else {
    const windowMs = 60 * 60 * 1000;
    record.standardTimestamps = record.standardTimestamps.filter((t) => now - t < windowMs);
    const limit = 200;
    const allowed = record.standardTimestamps.length < limit;
    if (allowed) {
      record.standardTimestamps.push(now);
    }
    const remaining = Math.max(0, limit - record.standardTimestamps.length);
    const oldest = record.standardTimestamps[0] || now;
    const resetTimeMs = oldest + windowMs;
    return { allowed, remaining, resetTimeMs, limit };
  }
}

export function resetTenantRateLimits(): void {
  TENANT_RATE_LIMIT_STORE.clear();
}

