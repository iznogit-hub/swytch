import type { Metadata } from "next";
import Link from "next/link";
import { nazarickDb } from "@/lib/nazarick/db";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: { absolute: "Status · Netherfiend" },
  robots: { index: false, follow: false },
};

export default async function StatusPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const author = await nazarickDb().nzAuthor.findUnique({
    where: { statusToken: token },
    include: { books: { include: { outbounds: true, campaigns: true } }, orders: true },
  });
  if (!author) notFound();
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-serif text-5xl">{author.penName}</h1>
      <p className="mt-4 text-[#d9cbb8]">
        Tier {author.tier}. Site {author.siteMode}. Order {author.orders[0]?.status ?? "none"}.
      </p>
      <ul className="mt-8 space-y-6">
        {author.books.map((book) => (
          <li key={book.id} className="border border-[#3a322b] p-4">
            <h2 className="font-serif text-2xl">{book.title}</h2>
            <p className="mt-2 text-sm text-[#d9cbb8]">
              Magnet {book.magnetEnabled ? "on" : "off"} · SEO {book.seoIndexed ? "on" : "off"} · ARC campaigns {book.campaigns.length}
            </p>
            <p className="mt-2 text-sm">
              Welcome emails held: {book.outbounds.filter((item) => item.kind === "welcome" && item.status === "held").length}.
              They stay held until an approval or an auto-approval rule matches.
            </p>
            <p className="mt-2 text-sm">
              {book.magnetEnabled && <Link href={`/netherfiend/read/${book.slug}`}>Chapter page</Link>}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
