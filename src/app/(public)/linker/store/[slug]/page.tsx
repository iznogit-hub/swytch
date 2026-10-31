import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Users, ArrowLeft, BookOpen, ShieldCheck } from "lucide-react";
import { SampleBadge } from "@/components/ui/sample-badge";
import { PenPageMarker } from "@/components/shell/pen-page-marker";
import { namesAjGhost, penHouse } from "@/lib/pen-names";
import { getSyndicateBySlug } from "@/lib/linker/load";
import { linkerEnabled } from "@/lib/flags";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const syndicate = await getSyndicateBySlug(slug);
  if (!syndicate) {
    return { title: "Syndicate Store Not Found" };
  }

  return {
    title: `${syndicate.name} · Multi-Author Co-Op Store`,
    description: `${syndicate.tagline}. A collaborative author syndicate on Loyalties.space featuring ${syndicate.authors.map((a) => a.penName).join(", ")}.`,
    alternates: { canonical: absoluteUrl(`/linker/store/${syndicate.slug}`) },
  };
}

export default async function SyndicateStorePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if (!linkerEnabled()) {
    notFound();
  }

  const { slug } = await params;
  const syndicate = await getSyndicateBySlug(slug);
  if (!syndicate) {
    notFound();
  }

  const roster = syndicate.authors.map((author) => author.penName).join(" ");
  const showAj = namesAjGhost(roster) && penHouse(roster) !== "izno" && !/\bizno\b/i.test(roster);

  return (
    <div className="cb-issue" style={{ maxWidth: 1100 }}>
      <PenPageMarker ajGhost={showAj} />
      {/* Return to Linker */}
      <nav className="mb-6">
        <Link
          href="/linker"
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[var(--cb-crimson)] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Return to Linker Guilds & Pings
        </Link>
      </nav>

      {/* Hero Banner Plate */}
      <header className="p-8 sm:p-10 rounded-3xl border-4 border-[var(--cb-line)] bg-gradient-to-br from-stone-900 via-stone-950 to-black text-white shadow-[8px_8px_0_var(--cb-gutter)] mb-10 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <SampleBadge />
            <span
              className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider rounded-md border text-white"
              style={{
                backgroundColor: syndicate.accentColor,
                borderColor: syndicate.accentColor,
              }}
            >
              {syndicate.genre} CO-OP
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold rounded-md border border-stone-700 bg-stone-900/80 text-stone-300">
              <Users className="w-3.5 h-3.5 text-amber-400" />
              {syndicate.combinedSubscribers}
            </span>
          </div>

          <h1
            className="text-3xl sm:text-5xl font-black mb-3 leading-tight tracking-tight"
            style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
          >
            {syndicate.name}
          </h1>

          <p className="text-base sm:text-lg text-stone-300 max-w-2xl leading-relaxed mb-6 font-serif">
            {syndicate.tagline}
          </p>

          <div className="p-4 rounded-xl border border-stone-800 bg-black/60 max-w-2xl text-xs text-stone-400 leading-relaxed font-sans">
            <strong className="text-amber-400 uppercase tracking-widest font-mono block mb-1">
              Syndicate Manifesto
            </strong>
            {syndicate.manifesto}
          </div>
        </div>
      </header>

      {/* Allied Authors Roster */}
      <section className="mb-12">
        <div className="mb-4 pb-2 border-b-2 border-[var(--cb-line)] flex items-center justify-between">
          <h2
            className="text-2xl font-bold"
            style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
          >
            Allied Author Roster ({syndicate.authors.length} Pen Names)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {syndicate.authors.map((author) => (
            <div
              key={author.slug}
              className="p-5 rounded-2xl border-3 border-[var(--cb-line)] bg-[var(--cb-panel)] shadow-[4px_4px_0_var(--cb-gutter)] flex flex-col justify-between"
            >
              <div>
                <strong
                  className="text-lg font-bold text-[var(--cb-ink)] block mb-1"
                  style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
                >
                  {author.penName}
                </strong>
                <p className="text-xs text-[var(--cb-ink-soft)] leading-relaxed mb-3">
                  {author.tagline}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--cb-line)] flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-[var(--cb-crimson)]">
                  {author.subscriberCount} Readers
                </span>
                <Link
                  href={`/directory`}
                  className="hover:underline font-bold text-[var(--cb-ink)] flex items-center gap-1"
                >
                  Dossier →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Syndicate Bundles */}
      <section className="mb-12">
        <div className="mb-4 pb-2 border-b-2 border-[var(--cb-line)] flex items-center justify-between">
          <h2
            className="text-2xl font-bold"
            style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
          >
            Collaborative Store Bundles
          </h2>
          <span className="text-xs font-mono text-[var(--cb-ink-soft)]">
            Autonomous Royalty Split (98% Direct to Authors)
          </span>
        </div>

        <div className="space-y-6">
          {syndicate.bundles.map((bundle) => (
            <div
              key={bundle.id}
              className="p-6 sm:p-8 rounded-3xl border-4 border-[var(--cb-line)] bg-[var(--cb-panel)] shadow-[6px_6px_0_var(--cb-gutter)]"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 text-xs font-mono font-bold uppercase rounded bg-[var(--cb-crimson)] text-white">
                      {bundle.discountPercent}% OFF BUNDLE
                    </span>
                    <span className="text-xs font-mono text-[var(--cb-ink-soft)]">
                      Instant DRM-Free EPUB + PDF Delivery
                    </span>
                  </div>

                  <h3
                    className="text-2xl sm:text-3xl font-black text-[var(--cb-ink)] mb-2"
                    style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
                  >
                    {bundle.title}
                  </h3>

                  <p className="text-sm text-[var(--cb-ink-soft)] leading-relaxed max-w-2xl mb-4">
                    {bundle.description}
                  </p>

                  <div className="p-3 rounded-xl border-2 border-dashed border-[var(--cb-gold)] bg-[var(--cb-caption)] text-xs font-mono font-bold text-[var(--cb-gold)]">
                    ★ Collective Guild Perk: {bundle.perk}
                  </div>
                </div>

                <div className="p-6 rounded-2xl border-3 border-[var(--cb-line)] bg-[var(--cb-paper)] text-center flex-shrink-0 min-w-[220px]">
                  <span className="text-xs font-mono uppercase text-[var(--cb-ink-soft)] block mb-1">
                    Syndicate Price
                  </span>
                  <div className="mb-2">
                    <span className="line-through text-sm font-mono text-[var(--cb-ink-soft)] mr-2">
                      ${bundle.retailPriceUsd.toFixed(2)}
                    </span>
                    <strong className="text-3xl font-black text-[var(--cb-crimson)]">
                      ${bundle.syndicatePriceUsd.toFixed(2)}
                    </strong>
                  </div>

                  <p className="w-full py-3 px-4 border-2 border-[var(--cb-line)] bg-[var(--cb-panel)] text-xs font-mono font-bold uppercase tracking-wider text-center">
                    Sample boxset. Checkout is closed.
                  </p>
                </div>
              </div>

              {/* Books Included */}
              <div className="pt-4 border-t-2 border-[var(--cb-line)]">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--cb-ink-soft)] block mb-2">
                  Novels Included in This Co-Op Collection:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {bundle.books.map((bName, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl border border-[var(--cb-line)] bg-[var(--cb-paper)] flex items-center gap-2 text-xs font-bold text-[var(--cb-ink)]"
                    >
                      <BookOpen className="w-4 h-4 text-[var(--cb-crimson)] flex-shrink-0" />
                      <span className="truncate">{bName}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Autonomous Payout Notice */}
      <footer className="p-4 rounded-xl border border-[var(--cb-line)] bg-[var(--cb-paper)] text-center text-xs font-mono text-[var(--cb-ink-soft)] flex items-center justify-center gap-2">
        <ShieldCheck className="w-4 h-4 text-emerald-600" />
        <span>Sample store. Subscriber counts and prices are examples. Checkout does not take payment.</span>
      </footer>
    </div>
  );
}
