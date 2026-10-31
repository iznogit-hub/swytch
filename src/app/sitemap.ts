import type { MetadataRoute } from "next";
import { festivalsEnabled, bookBankEnabled, directoryEnabled, linkerEnabled } from "@/lib/flags";
import sampleBooks from "@/data/book-bank/book-bank-sample.json";
import linkerData from "@/data/linker/syndicates-sample.json";

const ORIGIN = "https://www.loyalties.space";

const BASE_PATHS = [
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
  const paths = [...BASE_PATHS];

  if (festivalsEnabled()) {
    paths.push("/festivals");
  }

  if (directoryEnabled()) {
    paths.push("/directory");
  }

  if (linkerEnabled()) {
    paths.push("/linker");
    for (const syn of linkerData.syndicates) {
      paths.push(`/linker/store/${syn.slug}`);
    }
  }

  if (bookBankEnabled()) {
    paths.push("/search");
    for (const book of sampleBooks) {
      paths.push(`/library/${book.id}`);
    }
  }

  return paths.map((path) => ({
    url: `${ORIGIN}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "/" || path === "/netherfiend" ? 1 : 0.7,
  }));
}
