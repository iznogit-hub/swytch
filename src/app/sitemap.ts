import type { MetadataRoute } from "next";

const ORIGIN = "https://www.loyalties.space";

const PATHS = [
  "/",
  "/premiere",
  "/services",
  "/tiers",
  "/modules",
  "/catalog",
  "/library",
  "/sagas",
  "/seats",
  "/letters",
  "/read",
  "/terms",
  "/netherfiend",
  "/netherfiend/subscribe",
  "/netherfiend/halloween",
  "/privacy",
  "/unsubscribe",
  "/netherfiend/how-it-works",
  "/netherfiend/claim",
  "/netherfiend/claim/aj-ghost",
  "/netherfiend/welcome",
  "/netherfiend/faq",
  "/netherfiend/authors/apply",
  "/netherfiend/books",
  "/netherfiend/privacy",
  "/netherfiend/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PATHS.map((path) => ({
    url: `${ORIGIN}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "/" || path === "/netherfiend" ? 1 : 0.7,
  }));
}
