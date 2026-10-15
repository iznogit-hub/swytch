import { MetadataRoute } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const URLS_PER_SITEMAP = 1000;

export async function generateSitemaps() {
  try {
    const totalCount = await prisma.pseoPage.count();
    const totalChunks = Math.ceil(totalCount / URLS_PER_SITEMAP);

    const chunks = [];
    for (let i = 0; i < totalChunks; i++) {
      chunks.push({ id: i });
    }

    // Zero PseoPage rows used to return [], so /sitemap.xml 404'd while the
    // database-down path still emitted id 0. Always publish at least one chunk.
    if (chunks.length === 0) {
      return [{ id: 0 }];
    }

    return chunks;
  } catch (error) {
    console.warn('[Sitemap] Failed to connect or query database. Skipping sitemap generation.');
    return [{ id: 0 }];
  }
}

export default async function sitemap({
  id,
}: {
  id: Promise<number> | number;
}): Promise<MetadataRoute.Sitemap> {
  // Await the ID if necessary (Next.js 15/16 dynamic param changes)
  const resolvedId = await Promise.resolve(id);

  let pages: any[] = [];
  try {
    pages = await prisma.pseoPage.findMany({
      skip: resolvedId * URLS_PER_SITEMAP,
      take: URLS_PER_SITEMAP,
      select: {
        slug: true,
        updatedAt: true,
      },
    });
  } catch (error) {
    console.warn('[Sitemap] Failed to query pages. Returning empty sitemap.');
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shiningtarot.com';

  return pages.map((page) => ({
    url: `${baseUrl}/explore/${page.slug}`,
    lastModified: page.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));
}