import { secretsMatch } from "./crypto";

export function adminAuthorized(request: Request): boolean {
  const expected = process.env.NAZARICK_ADMIN_TOKEN;
  if (!expected) return false;
  const header = request.headers.get("authorization") ?? "";
  const presented = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!presented) return false;
  return secretsMatch(presented, expected);
}

export function cronAuthorized(request: Request): boolean {
  const expected = process.env.NAZARICK_CRON_SECRET;
  if (!expected) return false;
  const header = request.headers.get("authorization") ?? "";
  const presented = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!presented) return false;
  return secretsMatch(presented, expected);
}
