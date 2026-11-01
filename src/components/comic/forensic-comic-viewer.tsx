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
            <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30">
              *EPISODE_{saga.issueNumber}_CINEMA*
            </span>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-sky-500/30">
              <div className="relative w-7 h-7 rounded-full overflow-hidden border border-sky-400">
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
                <span className="text-[10px] font-bold text-sky-300">ISSUE #{saga.issueNumber}</span>
                <span className="text-[9px] text-slate-400 font-medium">SOVEREIGN</span>
              </div>
            </div>
          </div>
        </div>

        {/* Issue Cover Banner */}
        <div className="relative p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#0c2340] via-[#0f2e54] to-[#164375] border border-sky-400/30 shadow-[0_12px_40px_rgba(2,132,199,0.3)] mb-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-sky-400/20 text-sky-200 border border-sky-300/30">
                  {saga.heroKicker}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  Desk: {houseVoice(saga.primaryAgent)}
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-2">
                {saga.romanNumeral}: {saga.title}
              </h1>
              <p className="text-lg md:text-xl font-bold text-sky-300 italic mb-4">
                {saga.subtitle}
              </p>
            </div>

            <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-900/70 border border-sky-400/40 text-center">
              <span className="text-[10px] font-bold text-sky-400">APPROVED DESK</span>
              <span className="text-xs text-sky-200">★ ★ ★</span>
              <span className="text-[10px] font-bold text-slate-300">IZNO & HUSH</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-6 border-t border-sky-500/20">
            <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/30">
              <strong className="text-xs font-black uppercase text-rose-300 tracking-wider">
                ⚠️ The Author Crisis:
              </strong>
              <p className="text-sm font-semibold text-rose-100 mt-2 leading-relaxed">
                {saga.crisisSummary}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-sky-950/40 border border-sky-500/30">
              <strong className="text-xs font-black uppercase text-sky-300 tracking-wider">
                ★ The Sovereign Solution:
              </strong>
              <p className="text-sm font-semibold text-sky-100 mt-2 leading-relaxed">
                {houseVoice(saga.swarmSolutionSummary)}
              </p>
            </div>
          </div>
        </div>

        {/* 8 Comic Panels Section */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black text-white tracking-tight">
            The 8-Panel Story Sequence:
          </h2>
          <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30">
            *8_PANELS*
          </span>
        </div>

        <div className="space-y-6">
          {saga.panels.map((p, idx) => (
            <Frame
              key={p.panelNumber}
              className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6 p-6 rounded-2xl bg-gradient-to-br from-[#0a1f3d]/90 to-[#0e2a52]/80 border border-sky-500/30 shadow-[0_10px_30px_rgba(2,132,199,0.2)]"
            >
              {/* Comic Artwork */}
              <div>
                <div className="relative aspect-square w-full rounded-xl overflow-hidden border border-sky-400/40 shadow-lg">
                  <Image
                    src={`/stories/gallery/${p.filename}`}
                    alt={p.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-900/90 text-sky-300 border border-sky-400/40 shadow">
                    PANEL {idx + 1}/8
                  </span>
                </div>
                <div className="flex items-center justify-between mt-3 text-xs text-slate-400 font-semibold">
                  <span>Illustration #{p.panelNumber} of 56</span>
                  <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-400/30">
                    {houseVoice(p.agentInCharge.name)}
                  </span>
                </div>
              </div>

              {/* Story Narrative */}
              <div className="flex flex-col justify-between space-y-4">
                <div className="p-4 rounded-xl bg-slate-900/60 border border-sky-400/20">
                  <span className="text-[11px] font-black uppercase tracking-wider text-sky-400">
                    ★ NARRATIVE DIALOGUE
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1 mb-2">
                    {p.title}
                  </h3>
                  <p className="text-base text-slate-200 font-medium leading-relaxed italic">
                    &ldquo;{houseVoice(p.storyProse)}&rdquo;
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-500/25">
                  <strong className="text-xs font-bold uppercase tracking-wider text-rose-300">
                    The Gatekeeper Toll:
                  </strong>
                  <p className="text-xs text-slate-300 mt-1 font-medium">
                    {p.problem}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/25">
                  <strong className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    ★ Sovereign Protocol:
                  </strong>
                  <ul className="mt-1 space-y-1 text-xs text-emerald-100 font-medium list-disc list-inside">
                    {p.howWeTackleIt.map((step, sIdx) => (
                      <li key={sIdx}>{houseVoice(step)}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-sky-500/20 text-xs text-slate-400">
                  <div>
                    Mechanism: <strong className="text-sky-300">{p.technicalMechanism}</strong>
                  </div>
                  <div>
                    Time Saved: <strong className="text-emerald-400">{p.timeSaved}</strong>
                  </div>
                </div>
              </div>
            </Frame>
          ))}
        </div>

        {/* Issue Navigation Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-10 pt-6 border-t border-sky-500/20">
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
                href="/seats"
                onClick={() => play("click")}
                className="st-btn text-sm font-semibold"
              >
                Claim Author Seat →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
