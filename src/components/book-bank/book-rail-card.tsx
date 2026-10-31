"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Headphones, BookOpen, Play } from "lucide-react";
import { usePlayer } from "@/components/player/player-provider";
import type { BookBankBook } from "@/lib/library/types";

interface BookRailCardProps {
  book: BookBankBook;
}

export function BookRailCard({ book }: BookRailCardProps) {
  const hasAudio = Boolean(book.librivox_url || book.audio);
  const { play } = usePlayer();

  return (
    <div className="group relative flex-none w-[160px] sm:w-[180px] select-none snap-start">
      <Link
        href={`/library/${book.id}`}
        className="block focus:outline-none"
        title={`${book.title} by ${book.author}`}
      >
        {/* Cover Art Frame */}
        <div className="relative aspect-[2/3] w-full border-3 border-[var(--cb-line)] bg-stone-900 shadow-[4px_4px_0_var(--cb-gutter)] group-hover:border-[var(--cb-gold)] group-hover:shadow-[6px_6px_0_var(--cb-gutter)] group-hover:-translate-y-1 transition-all overflow-hidden rounded-md">
          <Image
            src={book.cover_url}
            alt={book.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 160px, 180px"
            unoptimized
          />

          {/* Comic Stamps */}
          <div className="absolute top-2 left-2 flex flex-col gap-1 items-start">
            <span className="px-1.5 py-0.5 text-[9px] font-black font-mono tracking-wider bg-[var(--cb-crimson)] text-white border border-black shadow-[1px_1px_0_#000] uppercase rounded-sm">
              FREE
            </span>
            {hasAudio && (
              <span className="px-1.5 py-0.5 text-[9px] font-black font-mono tracking-wider bg-[var(--cb-gold)] text-black border border-black shadow-[1px_1px_0_#000] uppercase rounded-sm flex items-center gap-0.5">
                <Headphones className="w-2.5 h-2.5" /> AUDIO
              </span>
            )}
          </div>

          {/* Year stamp bottom right */}
          {book.year ? (
            <span className="absolute bottom-1.5 right-1.5 px-1 py-0.5 text-[9px] font-mono font-bold bg-black/90 text-white rounded border border-black shadow-[1px_1px_0_#000]">
              {book.year}
            </span>
          ) : null}
        </div>

        {/* Book Meta */}
        <div className="mt-2.5">
          <h4
            className="text-xs font-bold leading-tight line-clamp-2 text-[var(--cb-ink)] group-hover:text-[var(--cb-crimson)] transition-colors"
            style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
          >
            {book.title}
          </h4>
          <p className="mt-0.5 text-[11px] text-[var(--cb-ink-soft)] truncate font-serif">
            {book.author}
          </p>

          {/* Taste badge preview */}
          <div className="mt-1 flex items-center gap-1">
            <span className="text-[9px] font-mono font-semibold uppercase px-1 py-0.2 bg-[var(--cb-paper)] border border-[var(--cb-line)] text-[var(--cb-ink-soft)] rounded">
              {book.pace}
            </span>
            {book.mood[0] && (
              <span className="text-[9px] font-mono uppercase px-1 py-0.2 bg-[var(--cb-panel)] border border-[var(--cb-line)] text-[var(--cb-ink-soft)] rounded truncate max-w-[85px]">
                {book.mood[0]}
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Quick Actions Hover Bar */}
      <div className="mt-2 flex items-center gap-1 opacity-90 group-hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={() => play(book, hasAudio ? "audio" : "tts")}
          className="flex items-center justify-center gap-1 py-1 px-2 text-[10px] font-mono font-bold bg-[var(--cb-gold)] text-black border border-[var(--cb-line)] rounded"
        >
          <Play className="w-3 h-3" /> Play
        </button>
        <Link
          href={`/library/${book.id}/read`}
          className="flex-1 flex items-center justify-center gap-1 py-1 px-2 text-[10px] font-mono font-bold bg-[var(--cb-crimson)] text-white border border-[var(--cb-line)] rounded"
        >
          <BookOpen className="w-3 h-3" /> Read now
        </Link>
      </div>
      {hasAudio ? (
        <Link href={`/library/${book.id}/read#listen`} className="mt-1 block text-center text-[10px] font-mono font-bold underline text-[var(--cb-ink)]">
          Audiobook{book.audio?.totaltime ? ` · ${book.audio.totaltime}` : ""} · LibriVox
        </Link>
      ) : null}
    </div>
  );
}
