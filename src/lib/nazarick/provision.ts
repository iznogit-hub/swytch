import { randomBytes } from "crypto";
import {
  bookLimit,
  magnetAllowance,
  moduleIncluded,
  quoteSelection,
  seoAllowance,
  websiteUnlocked,
  type TierId,
} from "./catalog";
import { hashIp, slugify } from "./crypto";
import { nazarickDb } from "./db";
import type { OnboardingInput } from "./schemas";
import { buildWelcomeSequence } from "./welcome";
import { telegramDeepLink } from "./telegram";
import { absoluteUrl } from "./site";
import { WELCOME_AUTOMATION_NOTE } from "./welcome";
import { gateOutbound } from "./approval-store";

export function authorConfig(input: {
  penName: string;
  contactEmail: string;
  postalAddress?: string | null;
  tier: TierId;
  siteMode: "preview" | "unlocked";
  books: { title: string; slug: string; genre: string; logline: string }[];
}) {
  return {
    tenant_id: slugify(input.penName),
    author: {
      pen_name: input.penName,
      contact_email: input.contactEmail,
      postal_address: input.postalAddress || "[REQUIRED for CAN-SPAM — not yet provided]",
    },
    tier: input.tier,
    site_mode: input.siteMode,
    books: input.books,
    legal: {
      privacy_url: "/netherfiend/privacy",
      consent_text: `Send me the sample and occasional emails from ${input.penName}. Unsubscribe anytime.`,
    },
  };
}

export async function provisionAuthor(input: OnboardingInput, meta: { ip?: string; userAgent?: string }) {
  const db = nazarickDb();
  const tier = input.tier as TierId;
  const moduleIds = input.moduleIds;
  const quote = quoteSelection({ tier, interval: input.interval, moduleIds });
  const siteMode = websiteUnlocked({ tier, moduleIds }) ? "unlocked" : "preview";
  const magnets = magnetAllowance(tier, moduleIds);
  const seo = seoAllowance(tier, moduleIds);
  const statusToken = randomBytes(18).toString("hex");
  const authorSlugBase = slugify(input.penName);

  const author = await db.nzAuthor.create({
    data: {
      penName: input.penName,
      legalName: input.legalName,
      contactEmail: input.contactEmail.trim().toLowerCase(),
      postalAddress: input.postalAddress,
      country: input.country,
      timezone: input.timezone,
      listProvider: input.mailerlite.provider,
      listSize: input.mailerlite.listSize,
      mailerliteOptIn: input.mailerlite.wanted,
      telegramOptIn: input.telegram.wanted,
      telegramChannel: input.telegram.channelUrl || null,
      status: "provisioned",
      statusToken,
      tier,
      billingInterval: input.interval,
      siteMode,
      selectedModules: moduleIds,
      paymentStatus: "payment_pending",
      authorSlug: `${authorSlugBase}-${statusToken.slice(0, 6)}`,
    },
  });

  const books = [];
  for (let index = 0; index < input.books.length; index++) {
    const book = input.books[index];
    if (index >= bookLimit(tier)) break;
    let slug = slugify(`${input.penName}-${book.title}`);
    const clash = await db.nzBook.findUnique({ where: { slug } });
    if (clash) slug = `${slug}-${statusToken.slice(0, 4)}`;
    const magnetEnabled = index < magnets;
    const seoIndexed = seo === "all" ? true : index < seo;
    const chapterUrl = absoluteUrl(`/netherfiend/read/${slug}`);
    const telegramUrl = input.telegram.wanted ? telegramDeepLink(`${slug}_join`) : null;
    const welcome =
      input.mailerlite.wanted && (moduleIncluded(tier, "C2") || moduleIds.includes("C2"))
        ? buildWelcomeSequence({
            penName: input.penName,
            title: book.title,
            logline: book.logline,
            chapterUrl,
            telegramUrl,
          })
        : null;

    const config = {
      tenant_id: slug,
      author: {
        pen_name: input.penName,
        contact_email: input.contactEmail.trim().toLowerCase(),
        postal_address: input.postalAddress || "[REQUIRED for CAN-SPAM — not yet provided]",
      },
      book: {
        title: book.title,
        slug,
        genre: book.genre,
        hook: book.logline,
        summary: book.summary,
        content_warnings: book.contentWarnings,
        store_links: Object.fromEntries(book.links.map((link, i) => [`link_${i + 1}`, link])),
      },
      assets: {
        sample_key: book.sampleKey ?? null,
        formats: book.sampleKey?.endsWith(".epub") ? ["epub"] : ["pdf"],
      },
      delivery: {
        link_ttl_hours: 72,
        max_downloads: 3,
        watermark_text: "Prepared for {email} · {date} · ID {short_id}",
      },
      mailerlite: {
        wanted: input.mailerlite.wanted,
        group_id_env: `ML_GROUP_${slug.toUpperCase().replace(/-/g, "_")}`,
        fields: { source: "free_chapter", book: slug, genre: book.genre },
      },
      telegram: {
        enabled: input.telegram.wanted,
        verified: false,
        start: `${slug}_join`,
        url: telegramUrl,
      },
      legal: {
        privacy_url: "/netherfiend/privacy",
        consent_text: `Send me the sample and occasional emails from ${input.penName} about ${book.title}. Unsubscribe anytime.`,
      },
      entitlements: {
        tier,
        magnet: magnetEnabled,
        seo: seoIndexed,
        site_mode: siteMode,
      },
    };

    const created = await db.nzBook.create({
      data: {
        authorId: author.id,
        title: book.title,
        slug,
        genre: book.genre,
        logline: book.logline,
        summary: book.summary,
        contentWarnings: book.contentWarnings,
        status: book.status,
        existingLinks: book.links,
        retailerLinks: book.links,
        sampleKey: book.sampleKey,
        sampleFormat: book.sampleKey?.endsWith(".epub") ? "epub" : book.sampleKey ? "pdf" : null,
        config,
        welcomeSequence: welcome ? JSON.parse(JSON.stringify(welcome)) : undefined,
        telegramStart: `${slug}_join`,
        magnetEnabled,
        seoIndexed,
      },
    });

    if (welcome) {
      for (const email of welcome) {
        const payload = {
          kind: "welcome",
          bookId: created.id,
          day: email.day,
          subject: email.subject,
          body: email.body,
        };
        const gate = await gateOutbound({
          kind: "welcome",
          targetId: created.id,
          payload,
          requestedBy: "provisioner",
        });
        await db.nzOutbound.create({
          data: {
            kind: "welcome",
            bookId: created.id,
            payload,
            payloadHash: gate.payloadHash,
            status: gate.allow ? "approved" : "held",
            approvalId: gate.approvalId,
            scheduledFor: new Date(Date.now() + email.day * 24 * 60 * 60 * 1000),
          },
        });
      }
    }

    if (moduleIds.includes("D2")) {
      await db.nzArcCampaign.create({
        data: {
          bookId: created.id,
          capacity: 50,
          opensAt: new Date(),
        },
      });
    }

    books.push({
      id: created.id,
      slug,
      title: book.title,
      readPath: magnetEnabled ? `/netherfiend/read/${slug}` : null,
      bookPath: seoIndexed ? `/netherfiend/books/${slug}` : null,
      arcPath: moduleIds.includes("D2") ? `/netherfiend/arc/${slug}` : null,
      telegramStart: `${slug}_join`,
      welcomeHeld: Boolean(welcome),
    });
  }

  await db.nzSubmission.create({
    data: {
      authorId: author.id,
      payload: input as object,
      consentVersion: "2026-10-15",
      consentText:
        "I agree to the agency terms, the privacy note, that I control the rights in the files I upload, and that ARC reviews are voluntary and unpaid.",
      rightsConfirmed: true,
      honestReviewAck: true,
      marketingOptIn: input.consent.marketingOptIn,
      ipHash: meta.ip ? hashIp(meta.ip) : null,
      userAgent: meta.userAgent?.slice(0, 300),
    },
  });

  await db.nzOrder.create({
    data: {
      authorId: author.id,
      tier,
      billingInterval: input.interval,
      moduleIds,
      amountUsdCents: Math.round((quote.recurringUsd + quote.extraMonthlyUsd) * 100),
      creditsNoted: quote.includedCredits,
      status: "payment_pending",
      quote: JSON.parse(JSON.stringify(quote)),
    },
  });

  await db.nzEvent.create({
    data: {
      type: "author_provisioned",
      meta: {
        authorId: author.id,
        tier,
        siteMode,
        moduleIds,
        automation: WELCOME_AUTOMATION_NOTE,
      },
    },
  });

  return {
    authorId: author.id,
    statusToken,
    authorSlug: author.authorSlug,
    siteMode,
    sitePath: `/netherfiend/a/${author.authorSlug}`,
    paymentStatus: "payment_pending" as const,
    quote,
    books,
  };
}
