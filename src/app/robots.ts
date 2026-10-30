import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/account",
        "/checkout",
      ],
    },
    sitemap: ["https://www.loyalties.space/sitemap.xml", "https://www.loyalties.space/netherfiend/sitemap.xml"],
    host: "https://www.loyalties.space",
  };
}
