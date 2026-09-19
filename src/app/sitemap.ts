import { MetadataRoute } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const URLS_PER_SITEMAP = 1000;

export async function generateSitemaps() {
  const totalCount = await prisma.pseoPage.count();
  const totalChunks = Math.ceil(totalCount / URLS_PER_SITEMAP);

  const chunks = [];
  for (let i = 0; i < totalChunks; i++) {
    chunks.push({ id: i });
  }
  
  return chunks;
}

export default async function sitemap({
  id,
}: {
  id: Promise<number> | number;
}): Promise<MetadataRoute.Sitemap> {
  // Await the ID if necessary (Next.js 15/16 dynamic param changes)
  const resolvedId = await Promise.resolve(id);

  const pages = await prisma.pseoPage.findMany({
    skip: resolvedId * URLS_PER_SITEMAP,
    take: URLS_PER_SITEMAP,
    select: {
      slug: true,
      updatedAt: true,
    },
  });

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shiningtarot.com';

  return pages.map((page) => ({
    url: `${baseUrl}/explore/${page.slug}`,
    lastModified: page.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));
}