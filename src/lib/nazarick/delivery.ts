import { createHash, randomBytes } from "crypto";
import { gateOutbound } from "./approval-store";
import { hashEmail, hashIp, shortId } from "./crypto";
import { nazarickDb } from "./db";
import { revealConfirmLinks } from "./flags";
import { upsertMailerLiteSubscriber } from "./mailerlite";
import { signDoiToken, signDownloadToken, verifyDoiToken, verifyDownloadToken } from "./signed-links";
import { readPrivateFile, savePrivateFile } from "./storage";
import { absoluteUrl } from "./site";
import { textToPdf, watermarkEpub, watermarkLine, watermarkPdf } from "./watermark";

export async function startSubscribe(input: {
  bookSlug: string;
  email: string;
  consentText: string;
  ip?: string;
  userAgent?: string;
  utm?: Record<string, string | undefined>;
}) {
  const db = nazarickDb();
  const book = await db.nzBook.findUnique({ where: { slug: input.bookSlug }, include: { author: true } });
  if (!book || !book.magnetEnabled) return { ok: false as const, status: 404, error: "This chapter page is not open." };

  const email = input.email.trim().toLowerCase();
  const emailHash = hashEmail(email);
  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24;
  const token = signDoiToken({ bookId: book.id, email, exp });
  const tokenHash = createHash("sha256").update(token).digest("hex");

  const subscriber = await db.nzSubscriber.upsert({
    where: { bookId_emailLower: { bookId: book.id, emailLower: email } },
    create: {
      bookId: book.id,
      emailLower: email,
      emailHash,
      source: "landing",
      status: "pending",
      confirmTokenHash: tokenHash,
      confirmExpiresAt: new Date(exp * 1000),
    },
    update: {
      status: "pending",
      confirmTokenHash: tokenHash,
      confirmExpiresAt: new Date(exp * 1000),
    },
  });

  const confirmUrl = absoluteUrl(`/netherfiend/read/confirm?token=${encodeURIComponent(token)}`);
  const payload = { kind: "doi_email", subscriberId: subscriber.id, email, confirmUrl, bookId: book.id };
  const gate = await gateOutbound({
    kind: "doi_email",
    targetId: subscriber.id,
    payload,
    requestedBy: "landing",
  });

  await db.nzEvent.create({
    data: {
      bookId: book.id,
      subscriberId: subscriber.id,
      type: gate.allow ? "doi_sent" : "doi_held",
      utm: input.utm,
      meta: { approvalId: gate.approvalId },
    },
  });

  if (gate.allow) {
    await sendTransactional({
      to: email,
      subject: `Confirm your copy of ${book.title}`,
      text: `Confirm this address to receive a watermarked sample of ${book.title}.\n\n${confirmUrl}\n\nIf you did not ask for this, ignore the email.\n\n${book.author.penName}\n${book.author.postalAddress || ""}`,
    });
  }

  return {
    ok: true as const,
    status: 200,
    held: !gate.allow,
    confirmUrl: revealConfirmLinks() ? confirmUrl : undefined,
  };
}

export async function confirmSubscribe(token: string, meta: { ip?: string; userAgent?: string }) {
  const parsed = verifyDoiToken(token);
  if (!parsed.ok) return { ok: false as const, error: parsed.reason };

  const db = nazarickDb();
  const book = await db.nzBook.findUnique({ where: { id: parsed.bookId }, include: { author: true } });
  if (!book) return { ok: false as const, error: "missing-book" };

  const subscriber = await db.nzSubscriber.findUnique({
    where: { bookId_emailLower: { bookId: book.id, emailLower: parsed.email } },
  });
  if (!subscriber || subscriber.status === "erased" || subscriber.status === "unsubscribed") {
    return { ok: false as const, error: "missing-subscriber" };
  }

  const config = (book.config ?? {}) as {
    legal?: { consent_text?: string };
    mailerlite?: { group_id_env?: string; fields?: Record<string, string> };
    delivery?: { link_ttl_hours?: number; max_downloads?: number };
  };

  if (subscriber.status !== "confirmed") {
    await db.nzSubscriber.update({
      where: { id: subscriber.id },
      data: { status: "confirmed", confirmedAt: new Date() },
    });
    await db.nzConsent.create({
      data: {
        subscriberId: subscriber.id,
        textVersion: "2026-10-15",
        consentText: config.legal?.consent_text || "Sample chapter and occasional email.",
        ipHash: meta.ip ? hashIp(meta.ip) : null,
        userAgent: meta.userAgent?.slice(0, 300),
      },
    });
  }

  const groupEnv = config.mailerlite?.group_id_env;
  const groupId = groupEnv ? process.env[groupEnv] ?? null : null;
  const sync = await upsertMailerLiteSubscriber({
    email: parsed.email,
    groupId: groupId ?? null,
    fields: {
      source: "free_chapter",
      book_slug: book.slug,
      ...(config.mailerlite?.fields ?? {}),
    },
  });
  if (!sync.ok) {
    await db.nzSyncFailure.create({
      data: {
        subscriberId: subscriber.id,
        payload: { email: parsed.email, groupEnv },
        error: sync.skipped || `status ${sync.status}`,
        nextRetryAt: new Date(Date.now() + 15 * 60 * 1000),
      },
    });
  }

  const ttlHours = config.delivery?.link_ttl_hours ?? 72;
  const maxDownloads = config.delivery?.max_downloads ?? 3;
  const existingGrant = await db.nzGrant.findFirst({
    where: { subscriberId: subscriber.id, revokedAt: null, expiresAt: { gt: new Date() } },
    orderBy: { createdAt: "desc" },
  });

  const grant =
    existingGrant ??
    (await db.nzGrant.create({
      data: {
        shortId: shortId(),
        subscriberId: subscriber.id,
        bookId: book.id,
        formats: book.sampleFormat === "epub" ? ["epub"] : ["pdf"],
        expiresAt: new Date(Date.now() + ttlHours * 60 * 60 * 1000),
        maxDownloads,
        watermarkText: watermarkLine({ email: parsed.email, shortId: "pending" }),
        purpose: "magnet",
      },
    }));

  const line = watermarkLine({ email: parsed.email, shortId: grant.shortId });
  if (grant.watermarkText !== line) {
    await db.nzGrant.update({ where: { id: grant.id }, data: { watermarkText: line } });
  }

  const already = await db.nzFile.findFirst({ where: { grantId: grant.id, deletedAt: null } });
  if (!already) {
    const fmt = book.sampleFormat === "epub" ? "epub" : "pdf";
    let master: Uint8Array;
    if (book.sampleKey) {
      master = await readPrivateFile(book.sampleKey);
    } else {
      master = await textToPdf(
        book.summary || book.logline || "Sample chapter",
        book.title,
      );
    }
    const stamped =
      fmt === "epub" ? await watermarkEpub(master, line, grant.id) : await watermarkPdf(master, line, grant.id);
    const key = await savePrivateFile(`generated/${book.slug}/${grant.id}.${fmt}`, stamped);
    await db.nzFile.create({
      data: {
        grantId: grant.id,
        fmt,
        blobKey: key,
        sha256: createHash("sha256").update(stamped).digest("hex"),
      },
    });
  }

  await db.nzEvent.create({
    data: { bookId: book.id, subscriberId: subscriber.id, grantId: grant.id, type: "doi_confirmed" },
  });

  return { ok: true as const, grantId: grant.id, bookSlug: book.slug };
}

export async function grantStatus(grantId: string) {
  const grant = await nazarickDb().nzGrant.findUnique({
    where: { id: grantId },
    include: { files: true, subscriber: { include: { book: { include: { author: true } } } } },
  });
  if (!grant) return null;
  const book = grant.subscriber.book;
  const config = (book.config ?? {}) as { telegram?: { verified?: boolean; url?: string | null } };
  const remaining = Math.max(0, grant.maxDownloads - grant.downloads);
  const expired = grant.expiresAt.getTime() < Date.now() || Boolean(grant.revokedAt);
  const links = expired
    ? []
    : grant.files
        .filter((file) => !file.deletedAt)
        .map((file) => ({
          fmt: file.fmt,
          href: `/api/nazarick/dl/${signDownloadToken({
            grant_id: grant.id,
            fmt: file.fmt,
            tenant: book.slug,
            exp: Math.floor(grant.expiresAt.getTime() / 1000),
            jti: randomBytes(8).toString("hex"),
          })}`,
        }));
  return {
    bookTitle: book.title,
    penName: book.author.penName,
    expired,
    revoked: Boolean(grant.revokedAt),
    remaining,
    expiresAt: grant.expiresAt.toISOString(),
    watermark: grant.watermarkText,
    links,
    telegram: config.telegram?.verified ? config.telegram.url : null,
    storeLinks: book.retailerLinks,
  };
}

export async function streamDownload(token: string): Promise<
  | { ok: true; bytes: Uint8Array; filename: string; contentType: string }
  | { ok: false; status: number; error: string }
> {
  const verified = verifyDownloadToken(token);
  if (!verified.ok) return { ok: false, status: verified.reason === "expired" ? 410 : 401, error: verified.reason };
  const db = nazarickDb();
  const grant = await db.nzGrant.findUnique({ where: { id: verified.claims.grant_id } });
  if (!grant || grant.revokedAt) return { ok: false, status: 410, error: "revoked" };
  if (grant.expiresAt.getTime() < Date.now()) return { ok: false, status: 410, error: "expired" };
  if (grant.downloads >= grant.maxDownloads) return { ok: false, status: 410, error: "limit" };

  const bumped = await db.nzGrant.updateMany({
    where: { id: grant.id, downloads: { lt: grant.maxDownloads }, revokedAt: null },
    data: { downloads: { increment: 1 } },
  });
  if (bumped.count === 0) return { ok: false, status: 410, error: "limit" };

  const file = await db.nzFile.findFirst({
    where: { grantId: grant.id, fmt: verified.claims.fmt, deletedAt: null },
  });
  if (!file) return { ok: false, status: 404, error: "file" };
  const bytes = await readPrivateFile(file.blobKey);
  await db.nzEvent.create({
    data: { grantId: grant.id, bookId: grant.bookId, type: "download_started", meta: { fmt: file.fmt } },
  });
  const contentType = file.fmt === "epub" ? "application/epub+zip" : "application/pdf";
  return { ok: true, bytes, filename: `${verified.claims.tenant}.${file.fmt}`, contentType };
}

async function sendTransactional(input: { to: string; subject: string; text: string }) {
  const key = process.env.TRANSACTIONAL_EMAIL_API_KEY;
  const from = process.env.TRANSACTIONAL_FROM;
  if (!key || !from) return { skipped: true };
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: input.to, subject: input.subject, text: input.text }),
  });
  return { skipped: false };
}
