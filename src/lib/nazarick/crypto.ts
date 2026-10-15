import { createHash, createHmac, randomBytes, timingSafeEqual } from "crypto";

export function stableStringify(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map((item) => stableStringify(item)).join(",")}]`;
  const entries = Object.entries(value as Record<string, unknown>).sort(([a], [b]) =>
    a.localeCompare(b),
  );
  return `{${entries.map(([key, item]) => `${JSON.stringify(key)}:${stableStringify(item)}`).join(",")}}`;
}

export function hashPayload(payload: unknown): string {
  return createHash("sha256").update(stableStringify(payload)).digest("hex");
}

export function hashEmail(email: string, salt = process.env.EMAIL_HASH_SALT): string {
  if (!salt) throw new Error("EMAIL_HASH_SALT is not set");
  return createHash("sha256").update(`${salt}:${email.trim().toLowerCase()}`).digest("hex");
}

export function hashIp(ip: string, salt = process.env.EMAIL_HASH_SALT): string {
  if (!salt) return createHash("sha256").update(`ip:${ip}`).digest("hex");
  return createHash("sha256").update(`${salt}:ip:${ip}`).digest("hex");
}

export function maskEmail(email: string): string {
  const [local, domain] = email.trim().toLowerCase().split("@");
  if (!local || !domain) return "hidden";
  const visible = local.slice(0, 1);
  return `${visible}***@${domain}`;
}

export function shortId(): string {
  return randomBytes(4).toString("hex").toUpperCase().slice(0, 6);
}

export function secretsMatch(presented: string, expected: string): boolean {
  const left = createHash("sha256").update(presented).digest();
  const right = createHash("sha256").update(expected).digest();
  return timingSafeEqual(left, right);
}

export function signHs256(payload: Record<string, unknown>, secret: string, kid = "current"): string {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT", kid })).toString("base64url");
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", secret).update(`${header}.${body}`).digest("base64url");
  return `${header}.${body}.${signature}`;
}

export function verifyHs256(
  token: string,
  secrets: { kid: string; secret: string }[],
): { ok: true; payload: Record<string, unknown> } | { ok: false; reason: string } {
  const parts = token.split(".");
  if (parts.length !== 3) return { ok: false, reason: "malformed" };
  const [headerPart, bodyPart, signature] = parts;
  let header: { kid?: string; alg?: string };
  let payload: Record<string, unknown>;
  try {
    header = JSON.parse(Buffer.from(headerPart, "base64url").toString("utf8"));
    payload = JSON.parse(Buffer.from(bodyPart, "base64url").toString("utf8"));
  } catch {
    return { ok: false, reason: "malformed" };
  }
  if (header.alg !== "HS256") return { ok: false, reason: "alg" };
  const secret = secrets.find((item) => item.kid === (header.kid ?? "current"))?.secret ?? secrets[0]?.secret;
  if (!secret) return { ok: false, reason: "no-secret" };
  const expected = createHmac("sha256", secret).update(`${headerPart}.${bodyPart}`).digest("base64url");
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) {
    return { ok: false, reason: "signature" };
  }
  if (typeof payload.exp === "number" && payload.exp < Math.floor(Date.now() / 1000)) {
    return { ok: false, reason: "expired" };
  }
  return { ok: true, payload };
}

export function slugify(value: string): string {
  const slug = value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return slug || "book";
}
