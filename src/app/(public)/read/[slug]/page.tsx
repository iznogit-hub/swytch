import type { Metadata } from "next";
import Link from "next/link";
import { readerSession } from "@/auth";
import { CoverPlate } from "@/components/storefront/art";
import { BookDownloads } from "@/components/storefront/book-downloads";
import { EmptyHall } from "@/components/storefront/empty-hall";
import { TombReader } from "@/components/storefront/reader";
import { Frame } from "@/components/storefront/shell";
import { FLAGSHIP } from "@/config/storefront";
import { getLocale } from "@/lib/i18n";
import { databaseConfigured } from "@/lib/db-ready";
import { nazarickDb } from "@/lib/nazarick/db";
import { loadPublicDomain, loadPublicDomainText } from "@/lib/library/gutendex";
import { narrateConfigured } from "@/lib/library/tts";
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
  const locale = await getLocale();
  const session = await readerSession();

  if (slug === "netherfiend" || slug === "aj-ghost") {
    const house = slug === "netherfiend";
    return (
      <section className="ls-wrap ls-section">
        <header>
          <p className="ls-kicker">{house ? "Free book" : "Placeholder"}</p>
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
    return <EmptyHall kicker="Reading room" title="This title is not on the shelf." body="The library keeps house titles and public-domain works. This slug is neither." />;
  }

  let book: Awaited<ReturnType<typeof loadPublicDomain>> = null;
  let failure = false;
  try {
    book = await loadPublicDomain(Number(match[1]));
  } catch {
    failure = true;
  }
  if (failure) {
    return <EmptyHall kicker="Public domain" title="The shelf could not be reached." body="Gutendex did not answer. Nothing was invented in its place." />;
  }
  if (!book) {
    return <EmptyHall kicker="Public domain" title="This work is not offered here." body="Gutendex did not mark it as public domain, or the id is unknown. Only public-domain text is read in this room." />;
  }
  const loaded = await loadPublicDomainText(book);
  if (!loaded) {
    return <EmptyHall kicker="Public domain" title={book.title} body="A plain-text file was not available from Project Gutenberg for this id." />;
  }

  let position = 0;
  if (session?.user?.email && databaseConfigured()) {
    try {
      const reader = await nazarickDb().shopReader.findUnique({ where: { email: session.user.email } });
      if (reader) {
        const row = await nazarickDb().readingProgress.findUnique({ where: { readerId_bookSlug: { readerId: reader.id, bookSlug: slug } } });
        position = row?.position ?? 0;
      }
    } catch {
      position = 0;
    }
  }

  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Public domain</p>
        <h1>{book.title}</h1>
        <p className="ls-lede">{book.authors.join(", ") || "Author unnamed at the source"}</p>
        {loaded.truncated ? <p className="ls-note">The file was longer than this room holds. The source link below has the rest.</p> : null}
      </header>
      <TombReader
        slug={slug}
        title={book.title}
        text={loaded.text}
        locale={locale}
        signedIn={Boolean(session?.user?.email)}
        hallVoice={narrateConfigured()}
        initialPosition={position}
        sourceUrl={loaded.source}
      />
    </section>
  );
}
