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
            <span className="text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[var(--wash-blue,rgba(0,240,255,0.12))] text-[var(--color-primary,#00f0ff)] border border-[var(--color-border-cyan,rgba(0,240,255,0.35))] shadow-sm">
              *EPISODE_{saga.issueNumber}_CINEMA*
            </span>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--color-bg-card,rgba(0,0,0,0.75))] border border-[var(--color-border-cyan,rgba(0,240,255,0.35))]">
              <div className="relative w-7 h-7 rounded-full overflow-hidden border border-[var(--color-primary,#00f0ff)]">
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
                <span className="text-[10px] font-bold text-[var(--color-primary,#00f0ff)]">ISSUE #{saga.issueNumber}</span>
                <span className="text-[9px] text-[var(--color-text-muted,#7dd3fc)] font-medium">SOVEREIGN</span>
              </div>
            </div>
          </div>
        </div>

        {/* Issue Cover Banner */}
        <div className="relative p-6 sm:p-8 md:p-10 rounded-3xl bg-[var(--color-bg-card,#ffffff)] border border-[var(--color-border-cyan,rgba(0,240,255,0.35))] shadow-2xl mb-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-[var(--wash-blue,rgba(0,240,255,0.12))] text-[var(--color-primary,#00f0ff)] border border-[var(--color-border-cyan,rgba(0,240,255,0.35))]">
                  {saga.heroKicker}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-[var(--wash-amber,rgba(255,136,0,0.12))] text-[var(--color-amber,#ff8800)] border border-[var(--color-border-amber,rgba(255,136,0,0.35))]">
                  Desk: {houseVoice(saga.primaryAgent)}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-[var(--color-text-primary,#ffffff)] tracking-tight mb-3 leading-[1.05]">
                {saga.romanNumeral}: {saga.title}
              </h1>
              <p className="text-xl sm:text-2xl font-bold text-[var(--color-text-secondary,#7dd3fc)] italic mb-4 leading-snug">
                {saga.subtitle}
              </p>
            </div>

            <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[var(--color-bg-primary,rgba(0,0,0,0.6))] border border-[var(--color-border-cyan,rgba(0,240,255,0.35))] text-center shadow-lg">
              <span className="text-[10px] font-black uppercase text-[var(--color-primary,#00f0ff)] tracking-wider">APPROVED DESK</span>
              <span className="text-sm text-[var(--color-primary,#00f0ff)] my-0.5">★ ★ ★</span>
              <span className="text-[11px] font-bold text-[var(--color-text-muted,#7dd3fc)]">IZNO &amp; HUSH</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-6 pt-6 border-t border-[var(--color-border-cyan,rgba(0,240,255,0.2))]">
            <div className="p-5 rounded-2xl bg-[var(--wash-amber,rgba(255,136,0,0.08))] border border-[var(--color-border-amber,rgba(255,136,0,0.35))] shadow-md">
              <strong className="text-xs font-black uppercase text-[var(--color-amber,#ff8800)] tracking-wider flex items-center gap-1.5">
                <span>⚠️</span>
                <span>The Author Crisis:</span>
              </strong>
              <p className="text-sm sm:text-base font-semibold text-[var(--color-text-primary,#ffffff)] mt-2.5 leading-relaxed">
                {saga.crisisSummary}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[var(--wash-blue,rgba(0,240,255,0.08))] border border-[var(--color-border-cyan,rgba(0,240,255,0.35))] shadow-md">
              <strong className="text-xs font-black uppercase text-[var(--color-primary,#00f0ff)] tracking-wider flex items-center gap-1.5">
                <span>★</span>
                <span>The Sovereign Solution:</span>
              </strong>
              <p className="text-sm sm:text-base font-semibold text-[var(--color-text-primary,#ffffff)] mt-2.5 leading-relaxed">
                {houseVoice(saga.swarmSolutionSummary)}
              </p>
            </div>
          </div>
        </div>

        {/* 8 Comic Panels Section */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl sm:text-4xl font-black text-[var(--color-text-primary,#ffffff)] tracking-tight">
            The 8-Panel Story Sequence
          </h2>
          <span className="text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-[var(--wash-blue,rgba(0,240,255,0.12))] text-[var(--color-primary,#00f0ff)] border border-[var(--color-border-cyan,rgba(0,240,255,0.35))]">
            8 PANELS
          </span>
        </div>

        <div className="space-y-8">
          {saga.panels.map((p, idx) => (
            <Frame
              key={p.panelNumber}
              className="grid grid-cols-1 md:grid-cols-[380px_1fr] gap-6 md:gap-8 p-6 sm:p-8 rounded-3xl bg-[var(--color-bg-card,#ffffff)] border border-[var(--color-border-cyan,rgba(0,240,255,0.35))] shadow-xl"
            >
              {/* Comic Artwork */}
              <div>
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-[var(--color-border-cyan,rgba(0,240,255,0.35))] shadow-lg">
                  <Image
                    src={`/stories/gallery/${p.filename}`}
                    alt={p.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-lg bg-black/85 text-[var(--color-primary,#00f0ff)] border border-[var(--color-border-cyan,rgba(0,240,255,0.4))] shadow">
                    PANEL {idx + 1}/8
                  </span>
                </div>
                <div className="flex items-center justify-between mt-3 text-xs text-[var(--color-text-muted,#7dd3fc)] font-semibold">
                  <span>Illustration #{p.panelNumber} of 56</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--wash-blue,rgba(0,240,255,0.15))] text-[var(--color-primary,#00f0ff)] border border-[var(--color-border-cyan,rgba(0,240,255,0.3))] font-bold">
                    {houseVoice(p.agentInCharge.name)}
                  </span>
                </div>
              </div>

              {/* Story Narrative */}
              <div className="flex flex-col justify-between space-y-4">
                <div className="p-5 rounded-2xl bg-[var(--color-bg-secondary,rgba(2,6,18,0.5))] border border-[var(--color-border-glass,rgba(0,240,255,0.2))]">
                  <span className="text-xs font-black uppercase tracking-wider text-[var(--color-primary,#00f0ff)]">
                    ★ NARRATIVE DIALOGUE
                  </span>
                  <h3 className="text-2xl font-black text-[var(--color-text-primary,#ffffff)] mt-1.5 mb-2 leading-tight">
                    {p.title}
                  </h3>
                  <p className="text-base sm:text-lg text-[var(--color-text-primary,#ffffff)] font-medium leading-relaxed italic">
                    &ldquo;{houseVoice(p.storyProse)}&rdquo;
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[var(--wash-amber,rgba(255,136,0,0.08))] border border-[var(--color-border-amber,rgba(255,136,0,0.3))]">
                  <strong className="text-xs font-bold uppercase tracking-wider text-[var(--color-amber,#ff8800)] flex items-center gap-1.5">
                    <span>⚠️</span>
                    <span>The Gatekeeper Toll:</span>
                  </strong>
                  <p className="text-sm text-[var(--color-text-primary,#ffffff)] mt-1 font-medium">
                    {p.problem}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[var(--wash-blue,rgba(0,240,255,0.08))] border border-[var(--color-border-cyan,rgba(0,240,255,0.3))]">
                  <strong className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary,#00f0ff)] flex items-center gap-1.5">
                    <span>★</span>
                    <span>Sovereign Protocol:</span>
                  </strong>
                  <ul className="mt-1.5 space-y-1 text-sm text-[var(--color-text-primary,#ffffff)] font-medium list-disc list-inside">
                    {p.howWeTackleIt.map((step, sIdx) => (
                      <li key={sIdx}>{houseVoice(step)}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[var(--color-border-cyan,rgba(0,240,255,0.2))] text-xs text-[var(--color-text-muted,#7dd3fc)]">
                  <div>
                    Mechanism: <strong className="text-[var(--color-primary,#00f0ff)]">{p.technicalMechanism}</strong>
                  </div>
                  <div>
                    Time Saved: <strong className="text-emerald-400 font-bold">{p.timeSaved}</strong>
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
      </div>
    </div>
  );
}
