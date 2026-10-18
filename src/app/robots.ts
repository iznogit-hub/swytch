import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/"], // Protect admin and API routes
    },
    sitemap: [
      "https://loyalties.space/sitemap.xml",
      "https://loyalties.space/netherfiend/sitemap.xml",
    ],
  };
}