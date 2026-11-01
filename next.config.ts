import { withSentryConfig } from "@sentry/nextjs/config";
import withBundleAnalyzer from "@next/bundle-analyzer";
import type { NextConfig } from "next";

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  // 1. Disable Strict Mode to prevent double-firing auth in dev
  reactStrictMode: false,

  // 2. Prevent 308 redirects on trailing slashes for webhooks
  skipTrailingSlashRedirect: true,

  // 2. Allow ALL image domains & serve static images directly without optimizer failures
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },

  async redirects() {
    const retiredDesks = [
      "overseer",
      "data-collection",
      "data-os",
      "explorer",
      "launch-readiness",
      "leads",
      "master-check",
      "pseo",
      "publishing",
      "telemetry",
      "analytics",
      "bookclicker",
      "clients",
      "dashboard",
      "events",
      "facebook",
      "growth",
      "instagram",
      "mailerlite",
      "onboarding",
      "outreach",
      "playbooks",
      "pr-distribution",
      "system",
      "team",
      "telegram",
      "ugc",
      "whatsapp",
    ];
    return [
      { source: "/nazarick", destination: "/netherfiend", permanent: true },
      { source: "/nazarick/:path*", destination: "/netherfiend/:path*", permanent: true },
      { source: "/nazzarick", destination: "/netherfiend", permanent: true },
      { source: "/nazzarick/:path*", destination: "/netherfiend/:path*", permanent: true },
      { source: "/pricing", destination: "/tiers", permanent: false },
      { source: "/netherfiend.epub", destination: "/books/netherfiend.epub", permanent: true },
      { source: "/netherfiend.pdf", destination: "/books/netherfiend.pdf", permanent: true },
      { source: "/catalog", destination: "/library", permanent: false },
      { source: "/catalog/:path*", destination: "/library", permanent: false },
      { source: "/books", destination: "/library", permanent: false },
      { source: "/books/:slug([a-z0-9-]+)", destination: "/library", permanent: false },
      { source: "/netherfiend/halloween", destination: "/", permanent: false },
      { source: "/netherfiend/halloween/:path*", destination: "/", permanent: false },
      { source: "/arc", destination: "/", permanent: false },
      { source: "/arc/:path*", destination: "/", permanent: false },
      { source: "/advisor", destination: "/", permanent: false },
      { source: "/advisor/:path*", destination: "/", permanent: false },
      ...retiredDesks.flatMap((desk) => [
        { source: `/${desk}`, destination: "/", permanent: false },
        { source: `/${desk}/:path*`, destination: "/", permanent: false },
      ]),
    ];
  },

  // 3. NUCLEAR SECURITY HEADERS
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // A. Fixes "window.closed" error by disabling isolation
          { key: "Cross-Origin-Opener-Policy", value: "unsafe-none" },
          { key: "Cross-Origin-Embedder-Policy", value: "unsafe-none" },
          
          // B. Fixes "Client is offline" by allowing ALL connections
          // We set default-src to * (wildcard) to allow everything.
          { 
            key: "Content-Security-Policy", 
            value: "default-src * 'unsafe-inline' 'unsafe-eval' data: blob:;" 
          },
        ],
      },
    ];
  },
};

export default bundleAnalyzer(
  withSentryConfig(nextConfig, {
    silent: true,
    org: process.env.SENTRY_ORG,
    project: process.env.SENTRY_PROJECT,
    widenClientFileUpload: true,
    tunnelRoute: "/monitoring",
  })
);