"use client";

import Link from "next/link";
import Image from "next/image";
import { Frame } from "@/components/storefront/frame";
import { ComicThemeToggle } from "@/components/comic/theme-toggle";
import { houseVoice } from "@/components/comic/saga-data";
import { DETAILED_SAGAS, type DetailedSaga } from "@/config/sagas-detail";
import { useSfx } from "@/hooks/use-sfx";

export function ForensicComicViewer({ saga }: { saga: DetailedSaga }) {
  const { play } = useSfx();
  const prevIssue = saga.issueNumber > 1 ? DETAILED_SAGAS[saga.issueNumber - 2] : null;
  const nextIssue = saga.issueNumber < DETAILED_SAGAS.length ? DETAILED_SAGAS[saga.issueNumber] : null;

  return (
    <div className="ls-saga-detail-page py-6">
      <div className="max-w-6xl mx-auto px-4">
        {/* Navigation & Issue Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link
            href="/sagas"
            onClick={() => play("click")}
            className="st-btn st-btn-ghost text-sm font-semibold flex items-center gap-2"
          >
            ← Return to All Sagas
          </Link>
          <div className="flex items-center gap-3">
            <ComicThemeToggle />
            <span className="text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[var(--wash-blue,rgba(56,189,248,0.12))] text-[var(--color-primary,#38bdf8)] border border-[var(--color-border-cyan,rgba(56,189,248,0.35))] shadow-sm">
              *EPISODE_{saga.issueNumber}_CINEMA*
            </span>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--color-bg-card,rgba(0,0,0,0.75))] border border-[var(--color-border-cyan,rgba(56,189,248,0.35))]">
              <div className="relative w-7 h-7 rounded-full overflow-hidden border border-[var(--color-primary,#38bdf8)]">
                <Image
                  src="/stories/izno.jpg"
                  alt="President Izno"
                  fill
                  unoptimized
                  sizes="28px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-bold text-[var(--color-primary,#38bdf8)]">ISSUE #{saga.issueNumber}</span>
                <span className="text-[9px] text-[var(--color-text-muted,#7dd3fc)] font-medium">SOVEREIGN</span>
              </div>
            </div>
          </div>
        </div>

        {/* Issue Cover Banner */}
        <div className="relative p-6 sm:p-8 md:p-10 rounded-3xl apple-glass border border-white/80 dark:border-white/10 shadow-2xl mb-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-[var(--wash-blue,rgba(56,189,248,0.12))] text-[var(--color-primary,#38bdf8)] border border-[var(--color-border-cyan,rgba(56,189,248,0.35))]">
                  {saga.heroKicker}
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-[#ff9b21] border border-amber-400/30">
                  Desk: {houseVoice(saga.primaryAgent)}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-foreground tracking-tight mb-3 leading-[1.05]">
                {saga.romanNumeral}: {saga.title}
              </h1>
              <p className="text-xl sm:text-2xl font-bold text-muted-foreground italic mb-4 leading-snug">
                {saga.subtitle}
              </p>
            </div>

            <div className="flex flex-col items-center justify-center p-4 rounded-2xl apple-glass border border-sky-400/30 text-center shadow-lg">
              <span className="text-[10px] font-mono font-black uppercase text-sky-600 dark:text-sky-300 tracking-wider">APPROVED DESK</span>
              <span className="text-sm text-sky-600 dark:text-sky-300 my-0.5">★ ★ ★</span>
              <span className="text-[11px] font-bold text-muted-foreground">IZNO &amp; HUSH</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-6 pt-6 border-t border-black/5 dark:border-white/10">
            <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-400/30 shadow-md">
              <strong className="text-xs font-black uppercase text-amber-700 dark:text-[#ff9b21] tracking-wider flex items-center gap-1.5">
                <span>⚠️</span>
                <span>The Author Crisis:</span>
              </strong>
              <p className="text-sm sm:text-base font-semibold text-foreground mt-2.5 leading-relaxed">
                {saga.crisisSummary}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-sky-500/10 border border-sky-400/30 shadow-md">
              <strong className="text-xs font-black uppercase text-sky-600 dark:text-sky-300 tracking-wider flex items-center gap-1.5">
                <span>★</span>
                <span>The Sovereign Solution:</span>
              </strong>
              <p className="text-sm sm:text-base font-semibold text-foreground mt-2.5 leading-relaxed">
                {houseVoice(saga.swarmSolutionSummary)}
              </p>
            </div>
          </div>
        </div>

        {/* 8 Comic Panels Section */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
            The 8-Panel Story Sequence
          </h2>
          <span className="text-xs font-mono font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-400/30">
            // 8 PANELS
          </span>
        </div>

        <div className="space-y-8">
          {saga.panels.map((p, idx) => (
            <Frame
              key={p.panelNumber}
              className="grid grid-cols-1 md:grid-cols-[380px_1fr] gap-6 md:gap-8 p-6 sm:p-8 rounded-3xl apple-glass border border-white/80 dark:border-white/15 shadow-xl"
            >
              {/* Comic Artwork */}
              <div>
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-black/10 dark:border-white/15 shadow-lg">
                  <Image
                    src={`/stories/gallery/${p.filename}`}
                    alt={p.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 text-xs font-mono font-black uppercase tracking-wider px-3 py-1 rounded-full apple-glass text-sky-600 dark:text-sky-300 border border-sky-400/40 shadow">
                    PANEL {idx + 1}/8
                  </span>
                </div>
                <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground font-semibold">
                  <span>Illustration #{p.panelNumber} of 56</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-400/30 font-bold">
                    {houseVoice(p.agentInCharge.name)}
                  </span>
                </div>
              </div>

              {/* Story Narrative */}
              <div className="flex flex-col justify-between space-y-4">
                <div className="p-5 rounded-2xl bg-white/60 dark:bg-white/5 border border-black/5 dark:border-white/10">
                  <span className="text-xs font-mono font-black uppercase tracking-wider text-sky-600 dark:text-sky-300">
                    ★ NARRATIVE DIALOGUE
                  </span>
                  <h3 className="text-2xl font-black text-foreground mt-1.5 mb-2 leading-tight">
                    {p.title}
                  </h3>
                  <p className="text-base sm:text-lg text-foreground font-medium leading-relaxed italic">
                    &ldquo;{houseVoice(p.storyProse)}&rdquo;
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/30">
                  <strong className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-[#ff9b21] flex items-center gap-1.5">
                    <span>⚠️</span>
                    <span>The Gatekeeper Toll:</span>
                  </strong>
                  <p className="text-sm text-foreground mt-1 font-medium">
                    {p.problem}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-sky-500/10 border border-sky-400/30">
                  <strong className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-300 flex items-center gap-1.5">
                    <span>★</span>
                    <span>Sovereign Protocol:</span>
                  </strong>
                  <ul className="mt-1.5 space-y-1 text-sm text-foreground font-medium list-disc list-inside">
                    {p.howWeTackleIt.map((step, sIdx) => (
                      <li key={sIdx}>{houseVoice(step)}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-black/5 dark:border-white/10 text-xs text-muted-foreground">
                  <div>
                    Mechanism: <strong className="text-sky-600 dark:text-sky-300">{p.technicalMechanism}</strong>
                  </div>
                  <div>
                    Time Saved: <strong className="text-emerald-500 dark:text-emerald-400 font-bold">{p.timeSaved}</strong>
                  </div>
                </div>
                  <div>
                    Mechanism: <strong className="text-sky-600 dark:text-sky-300">{p.technicalMechanism}</strong>
                  </div>
                  <div>
                    Time Saved: <strong className="text-emerald-500 dark:text-emerald-400 font-bold">{p.timeSaved}</strong>
                  </div>
                </div>
              </div>
            </Frame>
          ))}
        </div>

        {/* Issue Navigation Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-12 pt-6 border-t border-[var(--color-border-cyan,rgba(0,240,255,0.2))]">
          <div>
            {prevIssue ? (
              <Link
                href={`/sagas/${prevIssue.slug}`}
                onClick={() => play("click")}
                className="st-btn st-btn-ghost text-sm font-semibold"
              >
                ← Previous: Issue #{prevIssue.issueNumber} ({prevIssue.romanNumeral})
              </Link>
            ) : (
              <Link
                href="/sagas"
                onClick={() => play("click")}
                className="st-btn st-btn-ghost text-sm font-semibold"
              >
                ← Back to Sagas
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3">
            {nextIssue ? (
              <Link
                href={`/sagas/${nextIssue.slug}`}
                onClick={() => play("click")}
                className="st-btn text-sm font-semibold"
              >
                Next: Issue #{nextIssue.issueNumber} ({nextIssue.romanNumeral}) →
              </Link>
            ) : (
              <Link
                href="/modules"
                onClick={() => play("click")}
                className="st-btn text-sm font-semibold"
              >
                Explore Author Modules →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
