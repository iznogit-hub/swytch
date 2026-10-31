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
        <div className="st-cover w-full transition-transform duration-300 group-hover:-translate-y-0.5">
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
            <span className="st-pill">Free</span>
            {hasAudio && (
              <span className="st-pill">
                <Headphones className="w-3 h-3" /> Audio
              </span>
            )}
          </div>

          {/* Year stamp bottom right */}
          {book.year ? (
            <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 text-[10px] bg-black/70 text-white rounded-full">
              {book.year}
            </span>
          ) : null}
        </div>

        {/* Book Meta */}
        <div className="mt-2.5">
          <h4 className="text-sm font-semibold leading-tight line-clamp-2">
            {book.title}
          </h4>
          <p className="mt-0.5 text-[12px] text-[var(--st-muted)] truncate">
            {book.author}
          </p>

          {/* Taste badge preview */}
          <div className="mt-1 flex items-center gap-1">
            <span className="text-[10px] px-1.5 py-0.5 rounded-full border border-[var(--st-line)] text-[var(--st-muted)]">
              {book.pace}
            </span>
            {book.mood[0] && (
              <span className="text-[10px] px-1.5 py-0.5 rounded-full border border-[var(--st-line)] text-[var(--st-muted)] truncate max-w-[85px]">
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
          className="st-btn min-h-9 px-3 text-xs"
        >
          <Play className="w-3 h-3" /> Play
        </button>
        <Link
          href={`/library/${book.id}/read`}
          className="st-btn st-btn-ghost min-h-9 flex-1 px-3 text-xs"
        >
          <BookOpen className="w-3 h-3" /> Read now
        </Link>
      </div>
      {hasAudio ? (
        <Link href={`/library/${book.id}/read#listen`} className="mt-1 block text-center text-[11px] underline text-[var(--st-muted)]">
          Audiobook{book.audio?.totaltime ? ` · ${book.audio.totaltime}` : ""} · LibriVox
        </Link>
      ) : null}
    </div>
  );
}
