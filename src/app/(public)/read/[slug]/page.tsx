import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CoverPlate } from "@/components/storefront/art";
import { BookDownloads } from "@/components/storefront/book-downloads";
import { EmptyHall } from "@/components/storefront/empty-hall";
import { Frame } from "@/components/storefront/shell";
import { FLAGSHIP } from "@/config/storefront";
import { getBookBankBookById } from "@/lib/library/book-bank";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: slug === "netherfiend" ? "Netherfiend" : "Reading room",
    alternates: { canonical: absoluteUrl(`/read/${slug}`) },
  };
}

export default async function ReadSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  if (slug === "netherfiend" || slug === "aj-ghost") {
    const house = slug === "netherfiend";
    return (
      <section className="ls-wrap ls-section">
        <header>
          <p className="ls-kicker">{house ? "Free book" : "Coming soon"}</p>
          <h1>{house ? FLAGSHIP.title : "AJ Ghost"}</h1>
          <p className="ls-lede">
            {house
              ? `${FLAGSHIP.tagline} The EPUB and the PDF are free. This room does not yet turn the pages on screen.`
              : "A blurb has not been filed. This room will not invent the book."}
          </p>
        </header>
        <Frame>
          <div className="ls-cover">
            <CoverPlate />
            <p className="ls-cover-note">{house ? "Izno" : "AJ Ghost"}</p>
          </div>
          {house ? (
            <ul className="ls-list">
              {FLAGSHIP.characters.map((person) => (
                <li key={person.name}>
                  {person.name}. {person.note}
                </li>
              ))}
            </ul>
          ) : null}
          {house ? <BookDownloads /> : null}
          <div className="ls-actions">
            <Link className="ls-btn ls-btn-ghost" href={house ? "/netherfiend" : "/netherfiend/claim/aj-ghost"}>
              {house ? "The book page" : "Claim the free book"}
            </Link>
          </div>
        </Frame>
      </section>
    );
  }

  const match = /^pd-(\d+)$/.exec(slug);
  if (!match) {
    return (
      <EmptyHall
        kicker="Reading room"
        title="This title is not on the shelf."
        body="The reading room keeps house titles and the rights-cleared book bank."
      />
    );
  }

  const book = await getBookBankBookById(Number(match[1]));
  if (!book) {
    return (
      <EmptyHall
        kicker="Book bank"
        title="This work is not on the rights-cleared shelf."
        body="Only titles filed in the book bank open in the reading room."
      />
    );
  }

  redirect(`/library/${book.id}/read`);
}
