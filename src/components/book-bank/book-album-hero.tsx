"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Headphones, BookmarkPlus, BookmarkCheck } from "lucide-react";
import { usePlayer } from "@/components/player/player-provider";
import type { BookBankBook } from "@/lib/library/types";

export function BookAlbumHero({ book }: { book: BookBankBook }) {
  const { play } = usePlayer();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("ls-shelf");
      const ids = raw ? (JSON.parse(raw) as string[]) : [];
      setSaved(ids.includes(book.id));
    } catch {
      /* ignore */
    }
  }, [book.id]);

  function toggleShelf() {
    try {
      const raw = window.localStorage.getItem("ls-shelf");
      let ids = raw ? (JSON.parse(raw) as string[]) : [];
      if (ids.includes(book.id)) {
        ids = ids.filter((id) => id !== book.id);
        setSaved(false);
      } else {
        ids.push(book.id);
        setSaved(true);
      }
      window.localStorage.setItem("ls-shelf", JSON.stringify(ids));
      window.dispatchEvent(new Event("ls-shelf-updated"));
    } catch {
      setSaved(false);
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
      <div className="md:col-span-4 flex flex-col items-center">
        <div className="st-cover w-full max-w-[280px]">
          <Image src={book.cover_url} alt={book.title} fill priority className="object-cover" sizes="280px" unoptimized />
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            <span className="st-pill">Free</span>
            {book.librivox_url ? (
              <span className="st-pill">
                <Headphones className="w-3 h-3" /> Audio
              </span>
            ) : null}
          </div>
        </div>
        <p className="mt-3 text-xs font-mono text-[var(--cb-ink-soft)] text-center">
          {book.gutenberg_id ? `Project Gutenberg #${book.gutenberg_id}` : book.source}
          {book.year ? ` · ${book.year}` : ""}
          {book.audio?.totaltime ? ` · Audio ${book.audio.totaltime}` : ""}
        </p>
      </div>
      <div className="md:col-span-8">
        <p className="cb-kicker">{book.shelf}</p>
        <h1 className="text-3xl sm:text-5xl leading-tight mb-2">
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
            className="st-btn"
          >
            <Headphones className="w-4 h-4" />
            Play
          </button>
          <Link
            href={`/library/${book.id}/read`}
            className="st-btn st-btn-ghost"
          >
            <BookOpen className="w-4 h-4" />
            Read now
          </Link>
          {book.librivox_url ? (
            <Link
              href={`/library/${book.id}/read#listen`}
              className="st-btn st-btn-ghost"
            >
              <Headphones className="w-4 h-4" />
              Listen
            </Link>
          ) : null}
          <button
            type="button"
            onClick={toggleShelf}
            className={`st-btn st-btn-ghost ${saved ? "is-saved" : ""}`}
            aria-pressed={saved}
            aria-label={saved ? `Remove ${book.title} from your saved shelf` : `Save ${book.title} to your shelf`}
          >
            {saved ? <BookmarkCheck className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />}
            {saved ? "Saved on shelf" : "Add to shelf"}
          </button>
        </div>
        <p className="text-[11px] font-mono text-[var(--cb-ink-soft)]">
          Public domain (source: Project Gutenberg / Gutendex copyright:false). LibriVox volunteer audio when a catalog link is on the card.
        </p>
      </div>
    </div>
  );
}
