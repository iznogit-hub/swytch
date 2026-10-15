import { signHs256, verifyHs256 } from "./crypto";

export interface DownloadClaims {
  grant_id: string;
  fmt: string;
  tenant: string;
  exp: number;
  jti: string;
}

function signingSecrets(): { kid: string; secret: string }[] {
  const current = process.env.DOWNLOAD_SIGNING_SECRET;
  const previous = process.env.DOWNLOAD_SIGNING_SECRET_PREV;
  const secrets: { kid: string; secret: string }[] = [];
  if (current) secrets.push({ kid: "current", secret: current });
  if (previous) secrets.push({ kid: "prev", secret: previous });
  return secrets;
}

export function signDownloadToken(claims: DownloadClaims): string {
  const secret = process.env.DOWNLOAD_SIGNING_SECRET;
  if (!secret) throw new Error("DOWNLOAD_SIGNING_SECRET is not set");
  return signHs256({ ...claims }, secret, "current");
}

export function verifyDownloadToken(token: string): { ok: true; claims: DownloadClaims } | { ok: false; reason: string } {
  const secrets = signingSecrets();
  if (secrets.length === 0) return { ok: false, reason: "no-secret" };
  const result = verifyHs256(token, secrets);
  if (!result.ok) return result;
  const payload = result.payload;
  if (
    typeof payload.grant_id !== "string" ||
    typeof payload.fmt !== "string" ||
    typeof payload.tenant !== "string"
  ) {
    return { ok: false, reason: "claims" };
  }
  return {
    ok: true,
    claims: {
      grant_id: payload.grant_id,
      fmt: payload.fmt,
      tenant: payload.tenant,
      exp: Number(payload.exp),
      jti: String(payload.jti ?? ""),
    },
  };
}

export function signDoiToken(payload: { bookId: string; email: string; exp: number }): string {
  const secret = process.env.DOI_SIGNING_SECRET;
  if (!secret) throw new Error("DOI_SIGNING_SECRET is not set");
  return signHs256(payload, secret, "doi");
}

export function verifyDoiToken(token: string): { ok: true; bookId: string; email: string } | { ok: false; reason: string } {
  const secret = process.env.DOI_SIGNING_SECRET;
  if (!secret) return { ok: false, reason: "no-secret" };
  const result = verifyHs256(token, [{ kid: "doi", secret }]);
  if (!result.ok) return result;
  if (typeof result.payload.bookId !== "string" || typeof result.payload.email !== "string") {
    return { ok: false, reason: "claims" };
  }
  return { ok: true, bookId: result.payload.bookId, email: result.payload.email };
}
