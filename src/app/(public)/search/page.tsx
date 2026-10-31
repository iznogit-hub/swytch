import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SearchClient } from "@/components/search/search-client";
import { bookBankEnabled } from "@/lib/flags";
import { loadAllBookBankBooks, toShelfCard } from "@/lib/library/book-bank";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the free book bank by title, author, shelf, pace, mood, trope, and audio.",
  alternates: { canonical: absoluteUrl("/search") },
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const query = (await searchParams).q?.trim() ?? "";
  if (!bookBankEnabled()) {
    redirect(query ? `/library?q=${encodeURIComponent(query)}` : "/library");
  }
  const books = (await loadAllBookBankBooks()).map(toShelfCard);
  return <SearchClient books={books} initialQuery={query} />;
}
