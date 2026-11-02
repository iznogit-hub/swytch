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
    <div className="st-page" style={{ maxWidth: 1100 }}>
      <PenPageMarker ajGhost={showAj} />
      {/* Return to Linker */}
      <nav className="mb-6">
        <Link
          href="/linker"
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-sky-500 hover:text-sky-400 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Return to Linker Guilds & Pings
        </Link>
      </nav>

      {/* Hero Banner Plate */}
      <header className="p-8 sm:p-10 rounded-3xl border border-white/20 dark:border-white/10 bg-gradient-to-br from-[#140c09] via-[#0e0806] to-[#080504] text-white shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.15)] mb-10 relative overflow-hidden backdrop-blur-2xl">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <SampleBadge />
            <span
              className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider rounded-full border text-white shadow-sm"
              style={{
                backgroundColor: syndicate.accentColor || "#38bdf8",
                borderColor: syndicate.accentColor || "#38bdf8",
              }}
            >
              {syndicate.genre} CO-OP
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-300">
              <Users className="w-3.5 h-3.5 text-sky-400" />
              {syndicate.combinedSubscribers}
            </span>
          </div>

          <h1
            className="text-3xl sm:text-5xl font-black mb-3 leading-tight tracking-tight text-white drop-shadow-sm"
            style={{ fontFamily: "var(--font-display, var(--st-font))" }}
          >
            {syndicate.name}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mb-6 font-serif">
            {syndicate.tagline}
          </p>

          <div className="p-4 rounded-2xl border border-white/10 bg-black/50 backdrop-blur-xl max-w-2xl text-xs text-slate-300 leading-relaxed font-sans">
            <strong className="text-[var(--color-amber,#ff9b21)] uppercase tracking-widest font-mono block mb-1">
              // Syndicate Manifesto
            </strong>
            {syndicate.manifesto}
          </div>
        </div>
      </header>

      {/* Allied Authors Roster */}
      <section className="mb-12">
        <div className="mb-4 pb-2 border-b border-black/10 dark:border-white/10 flex items-center justify-between">
          <h2
            className="text-2xl font-bold"
            style={{ fontFamily: "var(--font-display, var(--st-font))" }}
          >
            Allied Author Roster ({syndicate.authors.length} Pen Names)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {syndicate.authors.map((author) => (
            <div
              key={author.slug}
              className="p-5 rounded-3xl border border-white/20 dark:border-white/10 bg-white/75 dark:bg-[#140f0c]/85 backdrop-blur-2xl shadow-sm flex flex-col justify-between"
            >
              <div>
                <strong
                  className="text-lg font-bold text-[var(--color-text)] block mb-1"
                  style={{ fontFamily: "var(--font-display, var(--st-font))" }}
                >
                  {author.penName}
                </strong>
                <p className="text-xs text-[var(--st-muted)] leading-relaxed mb-3">
                  {author.tagline}
                </p>
              </div>

              <div className="pt-3 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-sky-500 dark:text-sky-400">
                  {author.subscriberCount} Readers
                </span>
                <Link
                  href={`/directory`}
                  className="hover:underline font-bold text-[var(--color-text)] flex items-center gap-1"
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
        <div className="mb-4 pb-2 border-b border-black/10 dark:border-white/10 flex items-center justify-between">
          <h2
            className="text-2xl font-bold"
            style={{ fontFamily: "var(--font-display, var(--st-font))" }}
          >
            Collaborative Store Bundles
          </h2>
          <span className="text-xs font-mono text-[var(--st-muted)]">
            Autonomous Royalty Split (98% Direct to Authors)
          </span>
        </div>

        <div className="space-y-6">
          {syndicate.bundles.map((bundle) => (
            <div
              key={bundle.id}
              className="p-6 sm:p-8 rounded-3xl border border-white/20 dark:border-white/10 bg-white/75 dark:bg-[#140f0c]/85 backdrop-blur-2xl shadow-sm"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 text-xs font-mono font-bold uppercase rounded-full bg-[var(--color-amber,#ff9b21)] text-black">
                      {bundle.discountPercent}% OFF BUNDLE
                    </span>
                    <span className="text-xs font-mono text-[var(--st-muted)]">
                      Instant DRM-Free EPUB + PDF Delivery
                    </span>
                  </div>

                  <h3
                    className="text-2xl sm:text-3xl font-black text-[var(--color-text)] mb-2"
                    style={{ fontFamily: "var(--font-display, var(--st-font))" }}
                  >
                    {bundle.title}
                  </h3>

                  <p className="text-sm text-[var(--st-muted)] leading-relaxed max-w-2xl mb-4">
                    {bundle.description}
                  </p>

                  <div className="p-3.5 rounded-2xl border border-[#ff9b21]/30 bg-[#ff9b21]/10 text-xs font-mono font-bold text-[var(--color-amber,#ff9b21)]">
                    ★ Collective Guild Perk: {bundle.perk}
                  </div>
                </div>

                <div className="p-6 rounded-3xl border border-white/20 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-xl text-center flex-shrink-0 min-w-[220px]">
                  <span className="text-xs font-mono uppercase text-[var(--st-muted)] block mb-1">
                    Syndicate Price
                  </span>
                  <div className="mb-2">
                    <span className="line-through text-sm font-mono text-[var(--st-muted)] mr-2">
                      ${bundle.retailPriceUsd.toFixed(2)}
                    </span>
                    <strong className="text-3xl font-black text-[var(--color-amber,#ff9b21)]">
                      ${bundle.syndicatePriceUsd.toFixed(2)}
                    </strong>
                  </div>

                  <p className="w-full py-2.5 px-4 rounded-xl border border-black/10 dark:border-white/10 bg-white/40 dark:bg-black/30 text-xs font-mono font-bold uppercase tracking-wider text-center text-[var(--st-muted)]">
                    Sample boxset. Checkout closed.
                  </p>
                </div>
              </div>

              {/* Books Included */}
              <div className="pt-4 border-t border-black/5 dark:border-white/10">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--st-muted)] block mb-2">
                  // Novels Included in This Co-Op Collection:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {bundle.books.map((bName, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl border border-black/5 dark:border-white/5 bg-white/50 dark:bg-white/5 flex items-center gap-2 text-xs font-bold text-[var(--color-text)]"
                    >
                      <BookOpen className="w-4 h-4 text-sky-400 flex-shrink-0" />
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
      <footer className="p-4 rounded-2xl border border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-xl text-center text-xs font-mono text-[var(--st-muted)] flex items-center justify-center gap-2">
        <ShieldCheck className="w-4 h-4 text-emerald-500" />
        <span>Sample store. Subscriber counts and prices are examples. Checkout does not take payment.</span>
      </footer>
    </div>
  );
}
