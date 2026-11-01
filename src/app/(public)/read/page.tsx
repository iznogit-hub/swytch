import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Frame } from "@/components/storefront/shell";
import { STARTER_PUBLIC_DOMAIN } from "@/lib/library/gutendex";
import { DETAILED_SAGAS } from "@/config/sagas-detail";
import { FLAGSHIP } from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Reading Room · Graphic Novel & Books",
  description: "Read the 7 graphic novel comic sagas, our flagship dark fantasy novella, and rights-cleared classics directly in your browser.",
  alternates: { canonical: absoluteUrl("/read") },
};

export default function ReadIndexPage() {
  return (
    <div className="ls-wrap ls-section py-8 space-y-12">
      {/* Editorial Room Header */}
      <header className="max-w-4xl">
        <p className="ls-kicker">Sovereign Reading Room</p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[var(--color-text-primary,#0a0f1d)] tracking-tight mt-2 mb-4 leading-[1.08]">
          Open a Graphic Novel or Book
        </h1>
        <p className="text-lg sm:text-xl text-[var(--color-text-muted,#475569)] font-medium leading-relaxed">
          The official Loyalties reading sanctuary. Experience all 7 interactive graphic novel sagas, read our flagship dark fantasy novella, or explore rights-cleared literary classics directly on screen.
        </p>
      </header>

      {/* Featured: Graphic Novel Comic Sagas */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-3 border-b border-[var(--color-border-cyan,rgba(0,240,255,0.3))]">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-[var(--color-primary,#00f0ff)]">
              ★ VISUAL CINEMA NOVEL
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[var(--color-text-primary,#0a0f1d)] tracking-tight mt-1">
              The 7 Author Sagas · 56-Panel Graphic Novel
            </h2>
          </div>
          <Link
            href="/sagas"
            className="st-btn font-bold text-sm flex items-center gap-2"
          >
            <span>Launch Cinema Player (All 56 Panels)</span>
            <span>→</span>
          </Link>
        </div>

        {/* 7 Issues Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DETAILED_SAGAS.map((saga) => (
            <div
              key={saga.slug}
              className="st-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-border-cyan,rgba(0,240,255,0.3))] p-0 transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/90">
                <Image
                  src={`/stories/gallery/${saga.panels[0].filename}`}
                  alt={saga.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <span className="absolute top-3 left-3 text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-black/85 text-[var(--color-primary,#00f0ff)] border border-[var(--color-border-cyan,rgba(0,240,255,0.4))] shadow">
                  {saga.romanNumeral} · ISSUE #{saga.issueNumber}
                </span>
                <span className="absolute bottom-3 left-3 text-xs font-bold text-sky-200">
                  8 Illustrated Panels
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-black text-[var(--color-text-primary,#0a0f1d)] tracking-tight leading-snug">
                    {saga.title}
                  </h3>
                  <p className="text-xs text-[var(--color-text-muted,#475569)] font-medium mt-1.5 line-clamp-2">
                    {saga.subtitle}
                  </p>
                </div>

                <Link
                  href={`/sagas/${saga.slug}`}
                  className="st-btn st-btn-ghost w-full text-center font-bold text-xs py-2.5 flex items-center justify-center gap-1.5"
                >
                  <span>Open Comic Reader</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured: Flagship Novella */}
      <section className="space-y-6 pt-4">
        <div className="pb-3 border-b border-[var(--color-border-cyan,rgba(0,240,255,0.3))]">
          <span className="text-xs font-black uppercase tracking-wider text-[var(--color-amber,#ff8800)]">
            ★ DARK FANTASY FLAGSHIP
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[var(--color-text-primary,#0a0f1d)] tracking-tight mt-1">
            {FLAGSHIP.title}: {FLAGSHIP.subtitle}
          </h2>
        </div>

        <Frame className="p-6 sm:p-8 rounded-3xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6 sm:gap-8 items-start">
            <div className="relative aspect-[3/4] w-full max-w-[240px] rounded-2xl overflow-hidden border border-[var(--color-border-cyan,rgba(0,240,255,0.35))] shadow-2xl bg-black/80 mx-auto md:mx-0">
              <Image
                src="/stories/izno.jpg"
                alt="Netherfiend Book Cover"
                fill
                unoptimized
                sizes="240px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-center">
                <span className="text-xs font-black uppercase text-[var(--color-primary,#00f0ff)]">By {FLAGSHIP.author}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary,#00f0ff)]">
                  {FLAGSHIP.world}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-[var(--color-text-primary,#0a0f1d)] tracking-tight mt-1 mb-2">
                  {FLAGSHIP.tagline} {FLAGSHIP.taglineAlt}
                </h3>
                <p className="text-sm sm:text-base text-[var(--color-text-primary,#0a0f1d)] font-medium leading-relaxed">
                  {FLAGSHIP.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-xs font-bold">
                {FLAGSHIP.genres.map((g) => (
                  <span
                    key={g}
                    className="px-3 py-1 rounded-full bg-[var(--wash-blue,rgba(0,240,255,0.1))] text-[var(--color-primary,#00f0ff)] border border-[var(--color-border-cyan,rgba(0,240,255,0.25))]"
                  >
                    {g}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3">
                <Link
                  href="/read/netherfiend"
                  className="st-btn font-bold text-sm px-6 py-3 flex items-center gap-2"
                >
                  <span>Read in Browser</span>
                  <span>→</span>
                </Link>
                <a
                  href="/books/netherfiend.epub"
                  download
                  className="st-btn st-btn-ghost text-xs font-bold px-4 py-2.5"
                >
                  Download EPUB
                </a>
                <a
                  href="/books/netherfiend.pdf"
                  download
                  className="st-btn st-btn-ghost text-xs font-bold px-4 py-2.5"
                >
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </Frame>
      </section>

      {/* Section: Public Domain Classics */}
      <section className="space-y-6 pt-4">
        <div className="pb-3 border-b border-[var(--color-border-cyan,rgba(0,240,255,0.3))]">
          <span className="text-xs font-black uppercase tracking-wider text-[var(--color-text-muted,#475569)]">
            RIGHTS-CLEARED ARCHIVE
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[var(--color-text-primary,#0a0f1d)] tracking-tight mt-1">
            Book Bank &amp; Literary Classics
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STARTER_PUBLIC_DOMAIN.map((book) => (
            <Frame key={book.id} className="p-6 rounded-2xl flex flex-col justify-between space-y-4">
              <div>
                <p className="text-xs font-bold text-[var(--color-primary,#00f0ff)] uppercase tracking-wider mb-1">
                  Public domain
                </p>
                <h3 className="text-lg font-bold text-[var(--color-text-primary,#0a0f1d)] leading-snug">
                  {book.title}
                </h3>
                <p className="text-xs text-[var(--color-text-muted,#475569)] mt-1">{book.author}</p>
              </div>
              <Link
                className="st-btn st-btn-ghost text-xs font-bold py-2 text-center"
                href={`/read/pd-${book.id}`}
              >
                Read in Browser
              </Link>
            </Frame>
          ))}
        </div>
      </section>
    </div>
  );
}
