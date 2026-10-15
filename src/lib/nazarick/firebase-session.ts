import { createVerify } from "crypto";

export interface NazarickSession {
  uid: string;
  email: string | null;
  emailVerified: boolean;
  /** Custom claim `role` or `nazarickRole` only. The swytch_role cookie is ignored. */
  role: string;
}

const CERTS_URL =
  "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";

let certCache: { certs: Record<string, string>; expiresAt: number } | null = null;

export function firebaseProjectId(): string {
  return process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "bubblepops-39e96";
}

/** Role comes from Firebase custom claims. A client cookie cannot set it. */
export function nazarickRole(claims: Record<string, unknown>): string {
  if (typeof claims.role === "string" && claims.role.trim()) return claims.role.trim();
  if (typeof claims.nazarickRole === "string" && claims.nazarickRole.trim()) return claims.nazarickRole.trim();
  return "author";
}

function decodePart(part: string): Record<string, unknown> {
  return JSON.parse(Buffer.from(part, "base64url").toString("utf8")) as Record<string, unknown>;
}

async function googleCerts(): Promise<Record<string, string>> {
  if (certCache && certCache.expiresAt > Date.now()) return certCache.certs;
  const response = await fetch(CERTS_URL);
  if (!response.ok) throw new Error("Firebase certs unavailable");
  const maxAge = Number(/max-age=(\d+)/.exec(response.headers.get("cache-control") || "")?.[1] || 3600);
  const certs = (await response.json()) as Record<string, string>;
  certCache = { certs, expiresAt: Date.now() + maxAge * 1000 };
  return certs;
}

export async function verifyFirebaseIdToken(token: string): Promise<NazarickSession> {
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("Malformed Firebase token");
  const header = decodePart(parts[0]);
  const claims = decodePart(parts[1]);
  if (header.alg !== "RS256" || typeof header.kid !== "string") throw new Error("Unexpected Firebase token header");
  const pem = (await googleCerts())[header.kid];
  if (!pem) throw new Error("Unknown Firebase signing key");
  const verified = createVerify("RSA-SHA256")
    .update(`${parts[0]}.${parts[1]}`)
    .verify(pem, Buffer.from(parts[2], "base64url"));
  if (!verified) throw new Error("Firebase token signature rejected");

  const projectId = firebaseProjectId();
  const now = Math.floor(Date.now() / 1000);
  if (claims.aud !== projectId) throw new Error("Firebase token audience rejected");
  if (claims.iss !== `https://securetoken.google.com/${projectId}`) throw new Error("Firebase token issuer rejected");
  if (typeof claims.exp !== "number" || claims.exp < now) throw new Error("Firebase token expired");
  if (typeof claims.sub !== "string" || !claims.sub) throw new Error("Firebase token missing subject");

  return {
    uid: claims.sub,
    email: typeof claims.email === "string" ? claims.email : null,
    emailVerified: claims.email_verified === true,
    role: nazarickRole(claims),
  };
}

export function bearerToken(request: Request): string | null {
  const header = request.headers.get("authorization") || "";
  const match = /^Bearer\s+(.+)$/i.exec(header);
  return match?.[1]?.trim() || null;
}
