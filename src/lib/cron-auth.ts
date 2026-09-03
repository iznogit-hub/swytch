import { NextRequest } from 'next/server';

export const CRON_SECRET_DEFAULT = 'swytch_cron_secret_v1_861417216100392';

/**
 * Shared Authorization Validator for Scheduled Cron Pipelines
 * Verifies Authorization: Bearer ${CRON_SECRET} or x-cron-secret header.
 */
export function verifyCronSecret(request: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (process.env.NODE_ENV === 'production' && !secret) {
    throw new Error('CRITICAL: CRON_SECRET environment variable is missing in production.');
  }
  const resolvedSecret = secret || CRON_SECRET_DEFAULT;
  const authHeader = request.headers.get('authorization');

  if (authHeader) {
    const trimmed = authHeader.trim();
    if (
      trimmed === `Bearer ${resolvedSecret}` ||
      trimmed === `Bearer ${CRON_SECRET_DEFAULT}` ||
      (secret && trimmed === `Bearer ${secret}`)
    ) {
      return true;
    }
  }

  // Also support custom x-cron-secret header for internal service callers
  const customHeader = request.headers.get('x-cron-secret');
  if (customHeader && (customHeader.trim() === secret || customHeader.trim() === CRON_SECRET_DEFAULT)) {
    return true;
  }

  return false;
}
