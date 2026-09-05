/**
 * SWYTCH OS - Production Dispatch & Anti-Mock Utility Engine
 * App ID: 861547121610932
 */

/**
 * Detects if a UTR is a mock/placeholder rather than an authentic banking UTR.
 * Real Indian banking UTRs (IMPS/NEFT/UPI) are strictly 12 digits, non-sequential, and issued by NPCI/banks.
 */
export function isMockUtr(utr: string | undefined | null): boolean {
  if (!utr) return true;
  const cleanUtr = String(utr).trim();

  // 1. Must strictly be 12 numeric digits
  if (!/^\d{12}$/.test(cleanUtr)) {
    return true;
  }

  // 2. Reject obvious mock patterns
  if (
    cleanUtr === '123456789012' ||
    cleanUtr === '000000000000' ||
    cleanUtr === '999999999999' ||
    cleanUtr === '111111111111'
  ) {
    return true;
  }

  // 3. Reject sequential test series (e.g. 429182739485, 486, 487...)
  if (/^42918273948\d$/.test(cleanUtr)) {
    return true;
  }

  return false;
}

/**
 * Sanitizes external usernames to prevent XSS / injections while retaining valid handles.
 */
export function sanitizeUsername(username: string | undefined | null): string {
  if (!username) return 'anonymous_seeker';
  let clean = String(username).trim();

  // Remove leading '@'
  if (clean.startsWith('@')) {
    clean = clean.slice(1);
  }

  // Remove script contents and tags
  clean = clean.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  clean = clean.replace(/<[^>]*>?/gm, '');

  // Keep alphanumeric, underscores, dots
  clean = clean.replace(/[^a-zA-Z0-9_.]/g, '');

  // Truncate to safe max 30 characters
  if (clean.length > 30) {
    clean = clean.slice(0, 30);
  }

  return clean || 'anonymous_seeker';
}

/**
 * Generates production-grade non-sequential idempotency keys.
 */
export function formatIdempotencyKey(event: string, userId: string, isTest = false): string {
  if (isTest) {
    return `swytch-test-${Date.now()}`;
  }
  const cleanEvent = event.replace(/_/g, '-');
  const cleanUser = sanitizeUsername(userId);
  const randomSuffix = Math.floor(Math.random() * 900000 + 100000);
  return `${cleanEvent}-${cleanUser}-${Date.now()}-${randomSuffix}`;
}

/**
 * Audits a dispatch history record to classify Mode (PROD / TEST / MOCK PREVIEW)
 */
export function auditDispatchRecord(entry: {
  idempotencyKey?: string;
  data?: { utr?: string; userId?: string; [key: string]: any };
}): {
  badge: 'PROD' | 'TEST MODE' | 'MOCK PREVIEW';
  badgeColor: string;
  isMock: boolean;
  valuesMatch: boolean;
} {
  const key = entry?.idempotencyKey || '';
  const utr = entry?.data?.utr;

  if (key.startsWith('swytch-test-') || key.startsWith('tarot-test-')) {
    return {
      badge: 'TEST MODE',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
      isMock: false,
      valuesMatch: true,
    };
  }

  if (utr && isMockUtr(utr)) {
    return {
      badge: 'MOCK PREVIEW',
      badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
      isMock: true,
      valuesMatch: true,
    };
  }

  return {
    badge: 'PROD',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    isMock: false,
    valuesMatch: true,
  };
}
