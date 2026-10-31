"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Headphones, Pause, Play } from "lucide-react";
import { usePlayer } from "@/components/player/player-provider";
import type { AudioTrack } from "@/lib/library/audio-tracks";

interface ChapterHeading {
  index: number;
  title: string;
}

interface HouseReaderProps {
  bookId: string;
  title: string;
  author: string;
  shelf: string;
  year: number | null;
  licence: string;
  coverUrl?: string;
  gutenbergId?: number | null;
  initialChapter: number;
  chapters: ChapterHeading[];
  initialParagraphs: string[];
  tracks: AudioTrack[];
  librivoxUrl: string | null;
  audioLabel: string;
}

interface Spot {
  chapter: number;
  page: number;
  scroll: number;
  updatedAt: string;
}

const FONT_KEY = "ls-read-font";
const THEME_KEY = "ls-read-theme";
const MODE_KEY = "ls-read-mode";

function wordsPerPage(font: number): number {
  if (font >= 22) return 220;
  if (font >= 19) return 280;
  return 340;
}

function paginate(paragraphs: string[], font: number): string[][] {
  const budget = wordsPerPage(font);
  const pages: string[][] = [];
  let current: string[] = [];
  let count = 0;
  for (const paragraph of paragraphs) {
    const words = paragraph.split(/\s+/).length;
    if (current.length > 0 && count + words > budget) {
      pages.push(current);
      current = [];
      count = 0;
    }
    current.push(paragraph);
    count += words;
  }
  if (current.length) pages.push(current);
  return pages.length ? pages : [[]];
}

export function HouseReader({
  bookId,
  title,
  author,
  shelf,
  year,
  licence,
  coverUrl = "",
  gutenbergId = null,
  initialChapter,
  chapters,
  initialParagraphs,
  tracks,
  librivoxUrl,
  audioLabel,
}: HouseReaderProps) {
  const [chapter, setChapter] = useState(initialChapter);
  const [loadedChapter, setLoadedChapter] = useState(initialChapter);
  const [paragraphs, setParagraphs] = useState(initialParagraphs);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"page" | "scroll">("page");
  const [font, setFont] = useState(18);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [page, setPage] = useState(0);
  const [ready, setReady] = useState(false);
  const scrollRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const toggleAudioRef = useRef<() => void>(() => undefined);
  const { present, registerListen, reportListen } = usePlayer();
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const touchX = useRef(0);

  const pages = useMemo(() => paginate(paragraphs, font), [paragraphs, font]);

  useEffect(() => {
    present(
      {
        id: bookId,
        title,
        author,
        cover_url: coverUrl,
        gutenberg_id: gutenbergId,
        librivox_url: librivoxUrl,
      },
      "Now reading",
    );
    return registerListen({
      id: bookId,
      toggle: () => toggleAudioRef.current(),
      seek: (ratio) => {
        const audio = audioRef.current;
        if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
        audio.currentTime = Math.min(audio.duration, Math.max(0, ratio * audio.duration));
      },
    });
  }, [author, bookId, coverUrl, gutenbergId, librivoxUrl, present, registerListen, title]);
  const pageIndex = Math.min(page, pages.length - 1);
  const storageKey = `ls-read:${bookId}`;

  const persist = useCallback(
    (next: { chapter: number; page: number; scroll: number }) => {
      const spot: Spot = { ...next, updatedAt: new Date().toISOString() };
      const ratio = chapters.length <= 1 ? next.page / Math.max(1, pages.length) : (next.chapter + next.page / Math.max(1, pages.length)) / chapters.length;
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(spot));
        window.localStorage.setItem(
          `reader_pos_${bookId}`,
          JSON.stringify({ slug: bookId, title, position: Math.min(1, Math.max(0, ratio)), updatedAt: spot.updatedAt })
        );
      } catch {
        /* private mode */
      }
    },
    [bookId, chapters.length, pages.length, storageKey, title]
  );

  useEffect(() => {
    try {
      const storedFont = Number(window.localStorage.getItem(FONT_KEY));
      if (storedFont >= 16 && storedFont <= 26) setFont(storedFont);
      const storedTheme = window.localStorage.getItem(THEME_KEY);
      if (storedTheme === "dark" || storedTheme === "gotham") setTheme("dark");
      else if (storedTheme === "light" || storedTheme === "day") setTheme("light");
      const storedMode = window.localStorage.getItem(MODE_KEY);
      if (storedMode === "scroll" || storedMode === "page") setMode(storedMode);
      const raw = window.localStorage.getItem(storageKey);
      if (raw && initialChapter === 0) {
        const spot = JSON.parse(raw) as Spot;
        if (Number.isFinite(spot.chapter) && spot.chapter > 0 && spot.chapter < chapters.length) {
          setChapter(spot.chapter);
        }
        if (Number.isFinite(spot.page)) setPage(spot.page);
      }
    } catch {
      /* ignore broken storage */
    }
    setReady(true);
  }, [chapters.length, initialChapter, storageKey]);

  useEffect(() => {
    if (!ready || chapter === loadedChapter) return;
    let cancel = false;
    setLoading(true);
    setError("");
    fetch(`/api/library/read/${encodeURIComponent(bookId)}?chapter=${chapter}`)
      .then(async (response) => {
        if (!response.ok) throw new Error("missing");
        return (await response.json()) as { paragraphs: string[] };
      })
      .then((payload) => {
        if (cancel) return;
        setParagraphs(payload.paragraphs);
        setLoadedChapter(chapter);
        setLoading(false);
      })
      .catch(() => {
        if (!cancel) {
          setLoading(false);
          setError("This chapter did not load. The rest of the book is still on the shelf.");
        }
      });
    return () => {
      cancel = true;
    };
  }, [bookId, chapter, loadedChapter, ready]);

  useEffect(() => {
    if (!ready) return;
    persist({ chapter, page: pageIndex, scroll: scrollRef.current?.scrollTop ?? 0 });
  }, [chapter, pageIndex, persist, ready]);

  function chooseChapter(next: number) {
    const clamped = Math.min(chapters.length - 1, Math.max(0, next));
    setChapter(clamped);
    setPage(0);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }

  function shiftFont(delta: number) {
    setFont((current) => {
      const next = Math.min(26, Math.max(16, current + delta));
      try {
        window.localStorage.setItem(FONT_KEY, String(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  function chooseTheme(next: "light" | "dark") {
    setTheme(next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      /* ignore */
    }
  }

  function chooseMode(next: "page" | "scroll") {
    setMode(next);
    try {
      window.localStorage.setItem(MODE_KEY, next);
    } catch {
      /* ignore */
    }
  }

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || tracks.length === 0) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      reportListen(false, "Now reading");
      return;
    }
    if (!audio.src) audio.src = tracks[trackIndex]?.url || "";
    void audio.play().then(() => {
      setPlaying(true);
      reportListen(true, "Now listening · LibriVox");
    }).catch(() => setPlaying(false));
  }, [playing, reportListen, trackIndex, tracks]);

  useEffect(() => {
    toggleAudioRef.current = toggleAudio;
  }, [toggleAudio]);

  function chooseTrack(next: number) {
    const index = Math.min(tracks.length - 1, Math.max(0, next));
    setTrackIndex(index);
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = tracks[index]?.url || "";
    if (playing) void audio.play().catch(() => setPlaying(false));
  }

  const visible = mode === "page" ? pages[pageIndex] ?? [] : paragraphs;
  const activeTrack = tracks[trackIndex];

  return (
    <div className="ls-house-reader" data-theme={theme} style={{ ["--hr-size" as string]: `${font}px` }}>
      <header className="ls-hr-mast">
        <Link href={`/library/${bookId}`} className="ls-hr-back">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to the book
        </Link>
        <p className="cb-kicker">{shelf}</p>
        <h1>{title}</h1>
        <p>
          {author}
          {year ? ` · ${year}` : ""}
        </p>
      </header>

      <div className="ls-hr-tools">
        <label>
          Chapter
          <select value={chapter} onChange={(event) => chooseChapter(Number(event.target.value))} aria-label="Chapter">
            {chapters.map((item) => (
              <option key={item.index} value={item.index}>
                {item.title}
              </option>
            ))}
          </select>
        </label>
        <div className="ls-hr-seg" role="group" aria-label="Reading mode">
          <button type="button" aria-pressed={mode === "page"} onClick={() => chooseMode("page")}>
            Pages
          </button>
          <button type="button" aria-pressed={mode === "scroll"} onClick={() => chooseMode("scroll")}>
            Scroll
          </button>
        </div>
        <div className="ls-hr-seg" role="group" aria-label="Paper">
          <button type="button" aria-pressed={theme === "light"} onClick={() => chooseTheme("light")}>
            Light
          </button>
          <button type="button" aria-pressed={theme === "dark"} onClick={() => chooseTheme("dark")}>
            Dark
          </button>
        </div>
        <div className="ls-hr-seg" role="group" aria-label="Type size">
          <button type="button" onClick={() => shiftFont(-2)} aria-label="Smaller type">
            A−
          </button>
          <button type="button" onClick={() => shiftFont(2)} aria-label="Larger type">
            A+
          </button>
        </div>
      </div>

      {error ? <p className="ls-hr-note">{error}</p> : null}
      {loading ? <p className="ls-hr-note st-loading">Turning the chapter…</p> : null}

      <article
        ref={scrollRef}
        className={mode === "scroll" ? "ls-hr-page is-scroll" : "ls-hr-page"}
        aria-label={title}
        onTouchStart={(event) => {
          touchX.current = event.changedTouches[0]?.clientX ?? 0;
        }}
        onTouchEnd={(event) => {
          if (mode !== "page") return;
          const end = event.changedTouches[0]?.clientX ?? touchX.current;
          const delta = end - touchX.current;
          if (delta < -48) setPage((current) => Math.min(pages.length - 1, current + 1));
          if (delta > 48) setPage((current) => Math.max(0, current - 1));
        }}
        onScroll={() => {
          if (mode === "scroll" && scrollRef.current) {
            persist({ chapter, page: 0, scroll: scrollRef.current.scrollTop });
          }
        }}
      >
        {visible.map((paragraph, index) => (
          <p key={`${chapter}-${pageIndex}-${index}`}>{paragraph}</p>
        ))}
      </article>

      {mode === "page" ? (
        <div className="ls-hr-pager">
          <button type="button" onClick={() => setPage((current) => Math.max(0, current - 1))} disabled={pageIndex === 0}>
            Prev
          </button>
          <p>
            Page {pageIndex + 1} of {pages.length}
          </p>
          <button
            type="button"
            onClick={() => setPage((current) => Math.min(pages.length - 1, current + 1))}
            disabled={pageIndex >= pages.length - 1}
          >
            Next
          </button>
        </div>
      ) : null}

      {tracks.length > 0 ? (
        <section className="ls-hr-audio" id="listen">
          <div className="ls-hr-audio-head">
            <Headphones className="w-4 h-4" />
            <div>
              <p>LibriVox audiobook{audioLabel ? ` · ${audioLabel}` : ""}</p>
              <strong>{activeTrack?.title}</strong>
            </div>
          </div>
          <audio
            ref={audioRef}
            preload="none"
            src={activeTrack?.url}
            onTimeUpdate={(event) => {
              const audio = event.currentTarget;
              if (!audio.paused) reportListen(true, "Now listening · LibriVox", audio.currentTime, audio.duration || 0);
            }}
            onEnded={() => {
              if (trackIndex < tracks.length - 1) chooseTrack(trackIndex + 1);
              else {
                setPlaying(false);
                reportListen(false, "Now reading");
              }
            }}
            onPause={() => {
              setPlaying(false);
              reportListen(false, "Now reading");
            }}
            onPlay={() => {
              setPlaying(true);
              reportListen(true, "Now listening · LibriVox");
            }}
          />
          <div className="ls-hr-audio-controls">
            <button type="button" onClick={toggleAudio} aria-label={playing ? "Pause audiobook" : "Play audiobook"}>
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {playing ? "Pause" : "Play"}
            </button>
            <button type="button" onClick={() => chooseTrack(trackIndex - 1)} disabled={trackIndex === 0}>
              Prev track
            </button>
            <button type="button" onClick={() => chooseTrack(trackIndex + 1)} disabled={trackIndex >= tracks.length - 1}>
              Next track
            </button>
            <label>
              Track
              <select value={trackIndex} onChange={(event) => chooseTrack(Number(event.target.value))} aria-label="Audiobook track">
                {tracks.map((track, index) => (
                  <option key={track.url} value={index}>
                    {track.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {librivoxUrl ? (
            <a href={librivoxUrl} target="_blank" rel="noopener noreferrer">
              LibriVox catalog
            </a>
          ) : null}
        </section>
      ) : librivoxUrl ? (
        <p className="ls-hr-note" id="listen">
          A LibriVox catalog page is on file.{" "}
          <a href={librivoxUrl} target="_blank" rel="noopener noreferrer">
            Open the listen link
          </a>
          .
        </p>
      ) : null}

      <footer className="ls-hr-foot">
        <p>{licence}</p>
        <p>Public-domain text, read inside the house. Position stays on this device.</p>
      </footer>
    </div>
  );
}
