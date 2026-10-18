import type { Metadata } from "next";
import Link from "next/link";
import { nazarickDb } from "@/lib/nazarick/db";
import { absoluteUrl } from "@/lib/nazarick/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ authorSlug: string }> }): Promise<Metadata> {
  const { authorSlug } = await params;
  const author = await nazarickDb().nzAuthor.findUnique({ where: { authorSlug } });
  const index = author?.siteMode === "unlocked";
  return {
    title: { absolute: author ? `${author.penName} · Netherfiend` : "Author · Netherfiend" },
    alternates: { canonical: absoluteUrl(`/netherfiend/a/${authorSlug}`) },
    robots: { index, follow: index },
  };
}

export default async function AuthorSitePage({ params }: { params: Promise<{ authorSlug: string }> }) {
  const { authorSlug } = await params;
  const author = await nazarickDb().nzAuthor.findUnique({
    where: { authorSlug },
    include: { books: true },
  });
  if (!author) notFound();
  const preview = author.siteMode !== "unlocked";
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      {preview && (
        <p className="mb-6 border border-[#d4652f] px-4 py-3 text-sm">
          Preview only. The public site unlocks with Plus, Pro, or a module of $29 or more.
        </p>
      )}
      <p className="text-xs uppercase tracking-[0.16em] text-[#d4652f]">Author</p>
      <h1 className="mt-2 font-serif text-5xl">{author.penName}</h1>
      <ul className="mt-8 space-y-4">
        {author.books.map((book) => (
          <li key={book.id}>
            <h2 className="font-serif text-2xl">{book.title}</h2>
            <p className="text-sm text-[#d9cbb8]">{book.logline}</p>
            {book.magnetEnabled && <Link className="text-sm text-[#d4652f]" href={`/netherfiend/read/${book.slug}`}>Free chapter</Link>}
          </li>
        ))}
      </ul>
    </div>
  );
}
