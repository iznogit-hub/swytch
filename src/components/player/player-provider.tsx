"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

export interface PlayableBook {
  id: string;
  title: string;
  author: string;
  cover_url: string;
  gutenberg_id: number;
  librivox_url: string | null;
}

export type PlayerMode = "audio" | "tts";

interface ReaderBridge {
  slug: string;
  speak: () => void;
  pause: () => void;
  stop: () => void;
}

interface StoredTrack {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  gutenbergId: number;
  librivoxUrl: string | null;
  mode: PlayerMode;
  position: number;
}

interface PlayerContextValue {
  track: StoredTrack | null;
  mode: PlayerMode;
  playing: boolean;
  position: number;
  duration: number;
  note: string;
  play: (book: PlayableBook, mode?: PlayerMode) => void;
  toggle: () => void;
  setMode: (mode: PlayerMode) => void;
  seek: (ratio: number) => void;
  registerReader: (bridge: ReaderBridge) => () => void;
}

const STORAGE_KEY = "ls-now-playing";
const PlayerContext = createContext<PlayerContextValue | null>(null);

export function mediaKind(url: string | null): "stream" | "catalog" | "none" {
  if (!url) return "none";
  if (/\.(mp3|ogg|wav|m4a|aac)(\?|$)/i.test(url) || /archive\.org\/download/i.test(url)) return "stream";
  return "catalog";
}

function readStored(): StoredTrack | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredTrack;
    if (!parsed?.id || !parsed.title) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [track, setTrack] = useState<StoredTrack | null>(null);
  const [mode, setModeState] = useState<PlayerMode>("audio");
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [note, setNote] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const readerRef = useRef<ReaderBridge | null>(null);
  const hydrated = useRef(false);

  useEffect(() => {
    const stored = readStored();
    if (stored) {
      setTrack(stored);
      setModeState(stored.mode);
      setPosition(stored.position || 0);
    }
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current || !track) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...track, mode, position }));
    } catch {
      /* private mode */
    }
  }, [track, mode, position]);

  const speakBlurb = useCallback((current: StoredTrack) => {
    if (!window.speechSynthesis) {
      setNote("This browser has no read-aloud voice.");
      setPlaying(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${current.title}. By ${current.author}. Public domain, source Project Gutenberg.`
    );
    utterance.onend = () => setPlaying(false);
    utterance.onerror = () => setPlaying(false);
    setPlaying(true);
    setNote("Read aloud uses the browser voice. Open the reader for the chapter.");
    window.speechSynthesis.speak(utterance);
  }, []);

  const play = useCallback((book: PlayableBook, nextMode?: PlayerMode) => {
    const kind = mediaKind(book.librivox_url);
    const chosen: PlayerMode = nextMode ?? (kind === "none" ? "tts" : "audio");
    const next: StoredTrack = {
      id: book.id,
      title: book.title,
      author: book.author,
      coverUrl: book.cover_url,
      gutenbergId: book.gutenberg_id,
      librivoxUrl: book.librivox_url,
      mode: chosen,
      position: 0,
    };
    setTrack(next);
    setModeState(chosen);
    setPosition(0);
    setDuration(0);
    window.speechSynthesis?.cancel();
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
    }

    if (chosen === "tts") {
      const slug = `pd-${book.gutenberg_id}`;
      if (readerRef.current?.slug === slug) {
        readerRef.current.speak();
        setPlaying(true);
        setNote("Read aloud");
        return;
      }
      speakBlurb(next);
      return;
    }

    if (kind === "catalog" && book.librivox_url) {
      window.open(book.librivox_url, "_blank", "noopener,noreferrer");
      setPlaying(false);
      setNote("Opens LibriVox. This is the catalog page, not an in-house stream.");
      return;
    }

    if (kind === "stream" && audio && book.librivox_url) {
      audio.src = book.librivox_url;
      void audio.play().then(() => setPlaying(true)).catch(() => {
        setPlaying(false);
        setNote("The audio file did not start.");
      });
      return;
    }

    setPlaying(false);
    setNote("No LibriVox link on this title. Switch to read aloud.");
  }, [speakBlurb]);

  const toggle = useCallback(() => {
    if (!track) return;
    const kind = mediaKind(track.librivoxUrl);
    if (mode === "tts" || kind === "none") {
      const slug = `pd-${track.gutenbergId}`;
      if (readerRef.current?.slug === slug) {
        if (playing) readerRef.current.pause();
        else readerRef.current.speak();
        setPlaying(!playing);
        return;
      }
      if (playing) {
        window.speechSynthesis?.cancel();
        setPlaying(false);
        return;
      }
      speakBlurb(track);
      return;
    }
    if (kind === "catalog" && track.librivoxUrl) {
      window.open(track.librivoxUrl, "_blank", "noopener,noreferrer");
      setNote("Opens LibriVox. This is the catalog page, not an in-house stream.");
      setPlaying(false);
      return;
    }
    const audio = audioRef.current;
    if (!audio || !track.librivoxUrl) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    if (!audio.src) audio.src = track.librivoxUrl;
    void audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [mode, playing, speakBlurb, track]);

  const setMode = useCallback((next: PlayerMode) => {
    setModeState(next);
    setPlaying(false);
    window.speechSynthesis?.cancel();
    audioRef.current?.pause();
    if (next === "audio" && track && mediaKind(track.librivoxUrl) === "catalog") {
      setNote("Opens LibriVox. This is the catalog page, not an in-house stream.");
    } else {
      setNote("");
    }
  }, [track]);

  const seek = useCallback((ratio: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    audio.currentTime = Math.min(audio.duration, Math.max(0, ratio * audio.duration));
  }, []);

  const registerReader = useCallback((bridge: ReaderBridge) => {
    readerRef.current = bridge;
    return () => {
      if (readerRef.current === bridge) readerRef.current = null;
    };
  }, []);

  const value = useMemo<PlayerContextValue>(() => ({
    track,
    mode,
    playing,
    position,
    duration,
    note,
    play,
    toggle,
    setMode,
    seek,
    registerReader,
  }), [duration, mode, note, play, playing, position, registerReader, seek, setMode, toggle, track]);

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={(event) => {
          const audio = event.currentTarget;
          setPosition(audio.currentTime);
          setDuration(audio.duration || 0);
        }}
        onEnded={() => setPlaying(false)}
      />
    </PlayerContext.Provider>
  );
}

export function usePlayer(): PlayerContextValue {
  const value = useContext(PlayerContext);
  if (!value) throw new Error("Player is not mounted");
  return value;
}

export function usePlayerOptional(): PlayerContextValue | null {
  return useContext(PlayerContext);
}
