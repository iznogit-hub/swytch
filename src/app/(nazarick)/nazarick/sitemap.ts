import type { MetadataRoute } from "next";
import { nazarickDb } from "@/lib/nazarick/db";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

const PATHS = [
  "/nazarick",
  "/nazarick/services",
  "/nazarick/pricing",
  "/nazarick/how-it-works",
  "/nazarick/faq",
  "/nazarick/contact",
  "/nazarick/privacy",
  "/nazarick/publishing-101",
  "/nazarick/authors/apply",
  "/nazarick/studio",
  "/nazarick/terms",
  "/nazarick/refund",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticEntries: MetadataRoute.Sitemap = PATHS.map((path) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "/nazarick" ? 1 : 0.7,
  }));
  try {
    const books = await nazarickDb().nzBook.findMany({
      where: { seoIndexed: true },
      select: { slug: true, updatedAt: true, magnetEnabled: true },
    });
    const bookEntries: MetadataRoute.Sitemap = books.flatMap((book) => {
      const entries: MetadataRoute.Sitemap = [
        {
          url: absoluteUrl(`/nazarick/books/${book.slug}`),
          lastModified: book.updatedAt,
          changeFrequency: "weekly",
          priority: 0.6,
        },
      ];
      if (book.magnetEnabled) {
        entries.push({
          url: absoluteUrl(`/nazarick/read/${book.slug}`),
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
