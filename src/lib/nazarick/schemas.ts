import { z } from "zod";
import { bookLimit, MODULES, type TierId } from "./catalog";

const linkValue = z.string().trim().url().max(400);

export const bookInputSchema = z.object({
  title: z.string().trim().min(1).max(200),
  genre: z.string().trim().min(1).max(120),
  logline: z.string().trim().min(1).max(280),
  summary: z.string().trim().min(1).max(8000),
  links: z.array(linkValue).max(12).default([]),
  contentWarnings: z.array(z.string().trim().max(80)).max(12).default([]),
  sampleKey: z.string().trim().max(240).optional(),
  status: z.enum(["draft", "preorder", "published"]).default("draft"),
});

export const onboardingSchema = z
  .object({
    penName: z.string().trim().min(1).max(120),
    legalName: z.string().trim().max(160).optional(),
    contactEmail: z.string().trim().email(),
    country: z.string().trim().min(2).max(80),
    postalAddress: z.string().trim().max(300).optional(),
    timezone: z.string().trim().max(80).optional(),
    tier: z.enum(["free", "plus", "pro"]),
    interval: z.enum(["monthly", "annual"]).default("monthly"),
    moduleIds: z.array(z.string()).max(40).default([]),
    books: z.array(bookInputSchema).min(1).max(10),
    mailerlite: z.object({
      wanted: z.boolean(),
      provider: z.string().trim().max(80).optional(),
      listSize: z.number().int().nonnegative().max(5_000_000).optional(),
    }),
    telegram: z.object({
      wanted: z.boolean(),
      channelUrl: z.union([z.literal(""), z.string().trim().url()]).optional(),
    }),
    consent: z.object({
      terms: z.literal(true),
      privacy: z.literal(true),
      rights: z.literal(true),
      honestReview: z.literal(true),
      marketingOptIn: z.boolean().default(false),
    }),
    formStartedAt: z.number().int(),
    companyWebsite: z.string().max(0).optional().or(z.literal("")),
    utm: z.record(z.string(), z.string().max(80)).optional(),
  })
  .superRefine((value, ctx) => {
    const known = new Set(MODULES.map((mod) => mod.id));
    for (const id of value.moduleIds) {
      if (!known.has(id)) {
        ctx.addIssue({ code: "custom", message: `Unknown module ${id}`, path: ["moduleIds"] });
      }
    }
    const limit = bookLimit(value.tier as TierId);
    if (value.books.length > limit) {
      ctx.addIssue({
        code: "custom",
        message: `${value.tier} includes ${limit} book profile${limit === 1 ? "" : "s"}.`,
        path: ["books"],
      });
    }
    if (Date.now() - value.formStartedAt < 3000) {
      ctx.addIssue({ code: "custom", message: "Form submitted too quickly.", path: ["formStartedAt"] });
    }
  });

export type OnboardingInput = z.infer<typeof onboardingSchema>;

export const subscribeSchema = z.object({
  bookSlug: z.string().trim().min(1).max(80),
  email: z.string().trim().email(),
  consent: z.literal(true),
  consentText: z.string().trim().min(8).max(500),
  formStartedAt: z.number().int(),
  companyWebsite: z.string().max(0).optional().or(z.literal("")),
  utm: z
    .object({
      source: z.string().max(80).optional(),
      medium: z.string().max(80).optional(),
      campaign: z.string().max(80).optional(),
      content: z.string().max(80).optional(),
    })
    .optional(),
});

export const arcApplySchema = z.object({
  bookSlug: z.string().trim().min(1).max(80),
  email: z.string().trim().email(),
  name: z.string().trim().min(1).max(120),
  country: z.string().trim().min(2).max(80),
  format: z.enum(["pdf", "epub"]),
  platforms: z.array(z.string().trim().min(1).max(40)).min(1).max(8),
  profileUrls: z.array(z.string().trim().url()).min(1).max(6),
  reviewLinks: z.array(z.string().trim().url()).max(6).default([]),
  genres: z.array(z.string().trim().min(1).max(40)).min(1).max(8),
  warningsAck: z.literal(true),
  canReviewIn21: z.boolean(),
  age18: z.literal(true),
  policyAck: z.literal(true),
  marketingOptIn: z.boolean().default(false),
  formStartedAt: z.number().int(),
  companyWebsite: z.string().max(0).optional().or(z.literal("")),
});

export const reviewSchema = z.object({
  applicationId: z.string().trim().min(1),
  platform: z.string().trim().min(1).max(40),
  url: z.string().trim().url(),
  disclosurePresent: z.boolean(),
});

export const FOUNDING_CONSENT_TEXT =
  "I agree to receive email from Netherfiend about the free offer I selected. I must confirm that email before I am added to the list. I can unsubscribe at any time.";

export const foundingAuthorSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  bookTitle: z.string().trim().min(1).max(200),
  genre: z.string().trim().min(1).max(120),
  offer: z.enum(["blurb", "seo"]),
  consent: z.literal(true),
  consentText: z.literal(FOUNDING_CONSENT_TEXT),
  src: z.string().trim().max(40).optional().or(z.literal("")),
  ref: z.string().trim().max(120).optional().or(z.literal("")),
  utm: z
    .object({
      utm_source: z.string().max(80).optional(),
      utm_medium: z.string().max(80).optional(),
      utm_campaign: z.string().max(80).optional(),
      utm_content: z.string().max(80).optional(),
      utm_term: z.string().max(80).optional(),
    })
    .optional(),
  formStartedAt: z.number().int(),
  companyWebsite: z.string().max(200).optional().or(z.literal("")),
});

export type FoundingAuthorInput = z.infer<typeof foundingAuthorSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email(),
  message: z.string().trim().min(10).max(4000),
  companyWebsite: z.string().max(0).optional().or(z.literal("")),
});
