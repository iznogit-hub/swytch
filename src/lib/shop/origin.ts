/** Relative paths only, and only back into the reading room. */
export function safeCallback(raw: string | null | undefined): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\") || raw.includes("\n")) return "/account";
  const path = raw.slice(0, 240);
  if (path.startsWith("/account") || path.startsWith("/checkout")) return path;
  return "/account";
}

export function publicOrigin(request: Request): string {
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") || "https";
  if (host && !host.includes(" ") && !host.includes("/")) return `${proto.split(",")[0].trim()}://${host.split(",")[0].trim()}`;
  return new URL(request.url).origin;
}

export function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").split(",")[0].trim();
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function validPhone(value: string): boolean {
  return /^\+?[0-9]{10,15}$/.test(value.replace(/[\s()-]/g, ""));
}

export function normalizePhone(value: string): string {
  return value.replace(/[\s()-]/g, "");
}
