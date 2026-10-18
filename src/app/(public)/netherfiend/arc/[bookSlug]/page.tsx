import type { Metadata } from "next";
import { ArcForm } from "@/components/nazarick/arc-form";
import { nazarickDb } from "@/lib/nazarick/db";
import { absoluteUrl } from "@/lib/nazarick/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ bookSlug: string }> }): Promise<Metadata> {
  const { bookSlug } = await params;
  return {
    title: { absolute: `ARC · ${bookSlug}` },
    alternates: { canonical: absoluteUrl(`/netherfiend/arc/${bookSlug}`) },
  };
}

export default async function ArcPage({ params }: { params: Promise<{ bookSlug: string }> }) {
  const { bookSlug } = await params;
  const book = await nazarickDb().nzBook.findUnique({
    where: { slug: bookSlug },
    include: { author: true, campaigns: true },
  });
  if (!book || book.campaigns.length === 0) notFound();
  return (
    <div className="mx-auto max-w-xl px-5 py-16">
      <h1 className="font-serif text-5xl">ARC · {book.title}</h1>
      <p className="mt-4 text-[#d9cbb8]">
        {book.author.penName} is sharing an advance copy. A review is not required. Nothing is offered in exchange.
        Suggested disclosure: “I received a free advance copy and am leaving this review voluntarily.”
      </p>
      {book.contentWarnings.length > 0 && <p className="mt-4 text-sm">Content notes: {book.contentWarnings.join(", ")}</p>}
      <ArcForm slug={book.slug} />
    </div>
  );
}
