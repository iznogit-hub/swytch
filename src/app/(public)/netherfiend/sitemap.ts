import type { MetadataRoute } from "next";
import { nazarickDb } from "@/lib/nazarick/db";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

const PATHS = [
  "/netherfiend",
  "/services",
  "/tiers",
  "/netherfiend/how-it-works",
  "/netherfiend/faq",
  "/netherfiend/authors/apply",
  "/netherfiend/privacy",
  "/netherfiend/publishing-101",
  "/netherfiend/studio",
  "/netherfiend/terms",
  "/netherfiend/refund",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticEntries: MetadataRoute.Sitemap = PATHS.map((path) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "/netherfiend" ? 1 : 0.7,
  }));
  try {
    const books = await nazarickDb().nzBook.findMany({
      where: { seoIndexed: true },
      select: { slug: true, updatedAt: true, magnetEnabled: true },
    });
    const bookEntries: MetadataRoute.Sitemap = books.flatMap((book) => {
      const entries: MetadataRoute.Sitemap = [
        {
          url: absoluteUrl(`/netherfiend/books/${book.slug}`),
          lastModified: book.updatedAt,
          changeFrequency: "weekly",
          priority: 0.6,
        },
      ];
      if (book.magnetEnabled) {
        entries.push({
          url: absoluteUrl(`/netherfiend/read/${book.slug}`),
          lastModified: book.updatedAt,
          changeFrequency: "weekly",
          priority: 0.6,
        });
      }
      return entries;
    });
    return [...staticEntries, ...bookEntries];
  } catch {
    return staticEntries;
  }
}
