"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Headphones, BookmarkPlus } from "lucide-react";
import { usePlayer } from "@/components/player/player-provider";
import type { BookBankBook } from "@/lib/library/book-bank";

export function BookAlbumHero({ book }: { book: BookBankBook }) {
  const { play } = usePlayer();
  const [saved, setSaved] = useState(false);

  function saveShelf() {
    try {
      const raw = window.localStorage.getItem("ls-shelf");
      const ids = raw ? (JSON.parse(raw) as string[]) : [];
      if (!ids.includes(book.id)) ids.push(book.id);
      window.localStorage.setItem("ls-shelf", JSON.stringify(ids));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
      <div className="md:col-span-4 flex flex-col items-center">
        <div className="relative w-full max-w-[280px] aspect-[2/3] border-4 border-[var(--cb-line)] bg-stone-950 shadow-[6px_6px_0_var(--cb-gutter)] overflow-hidden rounded-lg">
          <Image src={book.cover_url} alt={book.title} fill priority className="object-cover" sizes="280px" unoptimized />
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            <span className="px-2 py-0.5 text-[10px] font-black font-mono tracking-wider bg-[var(--cb-crimson)] text-white border border-black uppercase">FREE</span>
            {book.librivox_url ? (
              <span className="px-2 py-0.5 text-[10px] font-black font-mono tracking-wider bg-[var(--cb-gold)] text-black border border-black uppercase flex items-center gap-1">
                <Headphones className="w-3 h-3" /> AUDIO
              </span>
            ) : null}
          </div>
        </div>
        <p className="mt-3 text-xs font-mono text-[var(--cb-ink-soft)] text-center">
          Project Gutenberg #{book.gutenberg_id} · {book.year}
        </p>
      </div>
      <div className="md:col-span-8">
        <p className="cb-kicker">{book.shelf}</p>
        <h1 className="text-3xl sm:text-5xl font-black leading-tight mb-2" style={{ fontFamily: "var(--nz-display), Palatino, serif" }}>
          {book.title}
        </h1>
        <p className="text-lg italic text-[var(--cb-ink-soft)] mb-4">By {book.author}</p>
        <p className="text-sm mb-4">
          Pace {book.pace}
          {book.mood.length ? ` · ${book.mood.join(", ")}` : ""}
        </p>
        <div className="flex flex-wrap gap-3 mb-4">
          <button
            type="button"
            onClick={() => play(book, book.librivox_url ? "audio" : "tts")}
            className="flex items-center justify-center gap-2 py-3 px-6 bg-[var(--cb-gold)] text-black font-bold text-sm uppercase rounded-xl border-3 border-[var(--cb-line)] shadow-[4px_4px_0_var(--cb-gutter)]"
          >
            <Headphones className="w-4 h-4" />
            Play
          </button>
          <Link
            href={`/read/pd-${book.gutenberg_id}`}
            className="flex items-center justify-center gap-2 py-3 px-6 bg-[var(--cb-crimson)] text-white font-bold text-sm uppercase rounded-xl border-3 border-[var(--cb-line)] shadow-[4px_4px_0_var(--cb-gutter)]"
          >
            <BookOpen className="w-4 h-4" />
            Read
          </Link>
          <button
            type="button"
            onClick={saveShelf}
            className="flex items-center justify-center gap-2 py-3 px-6 bg-[var(--cb-panel)] font-bold text-sm uppercase rounded-xl border-3 border-[var(--cb-line)]"
          >
            <BookmarkPlus className="w-4 h-4" />
            {saved ? "Saved on this device" : "Add to shelf"}
          </button>
        </div>
        <p className="text-[11px] font-mono text-[var(--cb-ink-soft)]">
          Public domain (source: Project Gutenberg / Gutendex copyright:false). LibriVox volunteer audio when a catalog link is on the card.
        </p>
      </div>
    </div>
  );
}
