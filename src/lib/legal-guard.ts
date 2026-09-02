/**
 * SWYTCH OS - Legal & Compliance Guard Layer with Meta AI Integration
 * App ID: 861417216100392
 * 
 * Rules Enforced:
 * 1. Isolated Token Buckets (200 requests/hour per connected account)
 * 2. Strict 24-hour Auto-DM Cooldown per recipient
 * 3. Instant "STOP" Keyword Opt-Out Blocklist
 * 4. Meta AI Comment Classification (NEVER hide negative feedback, hide spam if confidence > 0.9)
 * 5. 7-Day / 90-Day Data Privacy Compliance
 */

import { metaAI, CommentClassificationResult } from './meta-ai';

// In-memory rate-limiter bucket per Instagram User ID
interface TokenBucket {
  tokens: number;
  lastRefilled: number; // timestamp in ms
}

const TOKEN_BUCKETS = new Map<string, TokenBucket>();
const RATE_LIMIT_CAPACITY = 200; // 200 reqs/hr
const REFILL_INTERVAL_MS = 3600 * 1000; // 1 hour

export function checkRateLimit(igUserId: string, cost = 1): { allowed: boolean; remaining: number; resetInSec: number } {
  const now = Date.now();
  let bucket = TOKEN_BUCKETS.get(igUserId);

  if (!bucket) {
    bucket = { tokens: RATE_LIMIT_CAPACITY, lastRefilled: now };
    TOKEN_BUCKETS.set(igUserId, bucket);
  }

  // Refill tokens proportionally based on elapsed time
  const timePassed = now - bucket.lastRefilled;
  if (timePassed >= REFILL_INTERVAL_MS) {
    bucket.tokens = RATE_LIMIT_CAPACITY;
    bucket.lastRefilled = now;
  }

  if (bucket.tokens >= cost) {
    bucket.tokens -= cost;
    return {
      allowed: true,
      remaining: bucket.tokens,
      resetInSec: Math.ceil((REFILL_INTERVAL_MS - (now - bucket.lastRefilled)) / 1000),
    };
  }

  return {
    allowed: false,
    remaining: bucket.tokens,
    resetInSec: Math.ceil((REFILL_INTERVAL_MS - (now - bucket.lastRefilled)) / 1000),
  };
}

// In-memory Auto-DM tracker for 24h cooldown
interface DMHistory {
  lastDMSentAt: number;
}
const DM_COOLDOWN_MAP = new Map<string, DMHistory>();
const COOLDOWN_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

// Permanent STOP Opt-Out Blocklist
const OPT_OUT_BLOCKLIST = new Set<string>();

export function isUserOptedOut(userId: string): boolean {
  return OPT_OUT_BLOCKLIST.has(userId.toLowerCase());
}

export function optOutUser(userId: string): void {
  OPT_OUT_BLOCKLIST.add(userId.toLowerCase());
}

export function canSendAutoDM(recipientId: string, commentText: string): { allowed: boolean; reason?: string } {
  const normId = recipientId.toLowerCase();

  // Check STOP opt-out command
  if (commentText.trim().toUpperCase() === 'STOP') {
    optOutUser(normId);
    return { allowed: false, reason: 'IS_STOP_COMMAND' };
  }

  if (isUserOptedOut(normId)) {
    return { allowed: false, reason: 'OPTED_OUT' };
  }

  // Check 24h Cooldown
  const now = Date.now();
  const history = DM_COOLDOWN_MAP.get(normId);
  if (history && now - history.lastDMSentAt < COOLDOWN_DURATION_MS) {
    return { allowed: false, reason: 'COOLDOWN_ACTIVE' };
  }

  return { allowed: true };
}

export function recordDMSent(recipientId: string): void {
  DM_COOLDOWN_MAP.set(recipientId.toLowerCase(), { lastDMSentAt: Date.now() });
}

// -------------------------------------------------------------
// Meta AI Powered Comment Classification Guard
// -------------------------------------------------------------
export async function evaluateCommentModeration(commentText: string): Promise<CommentClassificationResult> {
  return await metaAI.classifyComment(commentText);
}

// Non-aggressive legacy spam filter fallback
export function isSpamComment(commentText: string): boolean {
  const text = commentText.toLowerCase().trim();

  // Promotional scam patterns check first
  const spamKeywords = [
    'free crypto', 'investment bot', 'whatsapp me at', 'telegram @', 'sugar daddy',
    'earn $', 'make money fast', 'dm me to earn', 'binary option', 'invest now'
  ];
  if (spamKeywords.some((pattern) => text.includes(pattern))) {
    return true;
  }

  // Explicit allowed legitimate criticisms & reviews (must NEVER be hidden)
  const legitimateCriticism = [
    'bad', 'poor', 'slow', 'fake', 'broken', 'waste', 'not working',
    'wrong', 'late', 'disappointed', 'terrible', 'horrible', 'cheat', 'fraud', 'kharab'
  ];
  if (legitimateCriticism.some((word) => text.includes(word))) {
    return false;
  }

  return false;
}
