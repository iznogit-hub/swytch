import { MetadataRoute } from "next";
import { getPseoDataset } from "@/lib/pseo-data";

const BASE_URL = "https://loyalties.space";
const SITEMAP_CHUNK_SIZE = 10000;

export async function generateSitemaps() {
  const data = await getPseoDataset();
  const totalUrls = data.length;
  const chunkCount = Math.ceil(totalUrls / SITEMAP_CHUNK_SIZE);
  
  // Create an array of IDs based on the chunk count
  // If no data or small data, we still need at least 1 sitemap chunk (id: 0)
  if (chunkCount === 0) return [{ id: 0 }];
  
  return Array.from({ length: chunkCount }, (_, i) => ({ id: i }));
}

export default async function sitemap({ id }: { id: number }): Promise<MetadataRoute.Sitemap> {
  const data = await getPseoDataset();
  
  // Calculate slice for this specific chunk
  const start = id * SITEMAP_CHUNK_SIZE;
  const end = start + SITEMAP_CHUNK_SIZE;
  const chunkedData = data.slice(start, end);

  // Generate dynamic pSEO URLs
  const dynamicUrls: MetadataRoute.Sitemap = chunkedData.map((node) => ({
    url: `${BASE_URL}/explore/${node.slugPrimary}-and-${node.slugSecondary}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // Only append static core URLs to the first chunk (id: 0) to avoid duplicates across sitemap indexes
  if (id === 0) {
    const coreUrls: MetadataRoute.Sitemap = [
      {
        url: BASE_URL,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 1.0,
      },
      {
        url: `${BASE_URL}/advisor`,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 0.95,
      },
      {
        url: `${BASE_URL}/vip/naina`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.9,
      },
      {
        url: `${BASE_URL}/dashboard`,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 0.9,
      },
      {
        url: `${BASE_URL}/overseer`,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 0.85,
      },
      {
        url: `${BASE_URL}/auth/login`,
        lastModified: new Date(),
        changeFrequency: "yearly",
        priority: 0.8,
      },
    ];
    
    return [...coreUrls, ...dynamicUrls];
  }

  return dynamicUrls;
}