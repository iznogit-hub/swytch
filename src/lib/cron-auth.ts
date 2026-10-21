export const CRON_SECRET_DEFAULT = 'swytch_cron_secret_v1_861417216100392';

/**
 * Shared Authorization Validator for Scheduled Cron Pipelines
 * Verifies Authorization: Bearer ${CRON_SECRET} or x-cron-secret header.
 * A configured secret replaces the default. Production with no secret denies the job.
 */
export function verifyCronSecret(request: { headers: { get(name: string): string | null } }): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  const header = request.headers.get("authorization")?.trim() ?? "";
  const custom = request.headers.get("x-cron-secret")?.trim() ?? "";
  const presented = /^bearer\s+/i.test(header) ? header.replace(/^bearer\s+/i, "").trim() : custom;
  if (secret) return presented.length > 0 && presented === secret;
  if (process.env.NODE_ENV === "production") return false;
  return presented === CRON_SECRET_DEFAULT;
}
