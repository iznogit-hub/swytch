import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Headphones, ExternalLink, ArrowLeft, BookOpen } from "lucide-react";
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
import { getBookBankBookById } from "@/lib/library/book-bank";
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
        body="The library keeps house titles and public-domain works. This slug is neither."
      />
    );
  }

  const gutenbergId = Number(match[1]);
  const sampleFallback = await getBookBankBookById(gutenbergId);

  let book: Awaited<ReturnType<typeof loadPublicDomain>> = null;
  let failure = false;
  try {
    book = await loadPublicDomain(gutenbergId);
  } catch {
    failure = true;
  }

  if (failure && !sampleFallback) {
    return (
      <EmptyHall
        kicker="Public domain"
        title="The shelf could not be reached."
        body="Gutendex did not answer. Nothing was invented in its place."
      />
    );
  }

  const activeBook = book ?? (sampleFallback ? {
    id: sampleFallback.gutenberg_id,
    title: sampleFallback.title,
    authors: [sampleFallback.author],
    languages: sampleFallback.languages,
    textUrl: sampleFallback.text_url,
  } : null);

  if (!activeBook) {
    return (
      <EmptyHall
        kicker="Public domain"
        title="This work is not offered here."
        body="Gutendex did not mark it as public domain, or the id is unknown. Only public-domain text is read in this room."
      />
    );
  }

  const loaded = await loadPublicDomainText(activeBook);

  // Honest offline fallback if plain-text cannot be loaded from Gutenberg servers
  if (!loaded) {
    if (sampleFallback) {
      return (
        <section className="ls-wrap ls-section">
          <header className="mb-6">
            <Link
              href={`/library/${sampleFallback.id}`}
              className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[var(--cb-crimson)] uppercase mb-3 hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Return to Book Dossier
            </Link>
            <p className="ls-kicker">Project Gutenberg Offline Notice · {sampleFallback.shelf}</p>
            <h1>{sampleFallback.title}</h1>
            <p className="ls-lede">By {sampleFallback.author} ({sampleFallback.year})</p>
          </header>

          <Frame>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-4 flex flex-col items-center">
                <div className="relative w-48 aspect-[2/3] border-4 border-[var(--cb-line)] shadow-[6px_6px_0_var(--cb-gutter)] overflow-hidden bg-stone-900">
                  <Image
                    src={sampleFallback.cover_url}
                    alt={sampleFallback.title}
                    fill
                    className="object-cover"
                    sizes="192px"
                    unoptimized
                  />
                </div>
                <span className="mt-2 text-xs font-mono text-[var(--cb-ink-soft)]">
                  Gutenberg ID #{sampleFallback.gutenberg_id}
                </span>
              </div>

              <div className="md:col-span-8 flex flex-col justify-between">
                <div className="p-4 border-2 border-[var(--cb-line)] bg-[var(--cb-panel)] rounded-xl mb-4">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-[var(--cb-crimson)] mb-2">
                    Plain-Text Mirror Temporarily Unreachable
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--cb-ink)] mb-3">
                    Project Gutenberg's automated plain-text mirror did not answer.
                    In accordance with house law, <strong>no words were invented or substituted in its place</strong>.
                  </p>
                  <p className="text-xs text-[var(--cb-ink-soft)] font-mono">
                    Licence: {sampleFallback.licence}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={sampleFallback.read_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 bg-[var(--cb-crimson)] text-[var(--cb-bone)] font-bold text-xs uppercase tracking-wider rounded border-2 border-[var(--cb-line)] shadow-[3px_3px_0_var(--cb-gutter)]"
                  >
                    <BookOpen className="w-4 h-4" />
                    Read on Project Gutenberg Directly
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  {sampleFallback.librivox_url && (
                    <a
                      href={sampleFallback.librivox_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2.5 bg-[var(--cb-gold)] text-black font-bold text-xs uppercase tracking-wider rounded border-2 border-[var(--cb-line)] shadow-[3px_3px_0_var(--cb-gutter)]"
                    >
                      <Headphones className="w-4 h-4" />
                      Listen Free on LibriVox
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <a
                    href={sampleFallback.epub_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 bg-[var(--cb-paper)] font-bold text-xs uppercase tracking-wider rounded border-2 border-[var(--cb-line)]"
                  >
                    Download EPUB3
                  </a>
                </div>
              </div>
            </div>
          </Frame>
        </section>
      );
    }

    return (
      <EmptyHall
        kicker="Public domain"
        title={activeBook.title}
        body="A plain-text file was not available from Project Gutenberg for this id."
      />
    );
  }

  let position = 0;
  if (session?.user?.email && databaseConfigured()) {
    try {
      const reader = await nazarickDb().shopReader.findUnique({ where: { email: session.user.email } });
      if (reader) {
        const row = await nazarickDb().readingProgress.findUnique({
          where: { readerId_bookSlug: { readerId: reader.id, bookSlug: slug } },
        });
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
        <h1>{activeBook.title}</h1>
        <p className="ls-lede">{activeBook.authors.join(", ") || "Author unnamed at the source"}</p>
        {loaded.truncated ? (
          <p className="ls-note">The file was longer than this room holds. The source link below has the rest.</p>
        ) : null}
      </header>
      <TombReader
        slug={slug}
        title={activeBook.title}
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
