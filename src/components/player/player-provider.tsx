"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

export interface PlayableBook {
  id: string;
  title: string;
  author: string;
  cover_url: string;
  gutenberg_id: number | null;
  librivox_url: string | null;
}

export type PlayerMode = "audio" | "tts";

interface ReaderBridge {
  slug: string;
  speak: () => void;
  pause: () => void;
  stop: () => void;
}

interface ListenBridge {
  id: string;
  toggle: () => void;
  seek?: (ratio: number) => void;
}

interface StoredTrack {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  gutenbergId: number | null;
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
  speed: number;
  volume: number;
  muted: boolean;
  sleepTimer: number | null;
  play: (book: PlayableBook, mode?: PlayerMode) => void;
  present: (book: PlayableBook, note?: string) => void;
  registerListen: (bridge: ListenBridge) => () => void;
  reportListen: (active: boolean, note: string, position?: number, duration?: number) => void;
  toggle: () => void;
  setMode: (mode: PlayerMode) => void;
  seek: (ratio: number) => void;
  setSpeed: (speed: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  setSleepTimer: (minutes: number | null) => void;
  registerReader: (bridge: ReaderBridge) => () => void;
}

const STORAGE_KEY = "ls-now-playing";
const PREFS_KEY = "ls-player-prefs";
const PlayerContext = createContext<PlayerContextValue | null>(null);

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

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
  const [speed, setSpeedState] = useState(1);
  const [volume, setVolumeState] = useState(1);
  const [muted, setMuted] = useState(false);
  const [sleepTimer, setSleepTimerState] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const readerRef = useRef<ReaderBridge | null>(null);
  const listenRef = useRef<ListenBridge | null>(null);
  const trackIdRef = useRef<string | null>(null);
  const hydrated = useRef(false);

  useEffect(() => {
    const stored = readStored();
    if (stored) {
      setTrack(stored);
      setModeState(stored.mode);
      setPosition(stored.position || 0);
    }
    try {
      const prefs = window.localStorage.getItem(PREFS_KEY);
      if (prefs) {
        const p = JSON.parse(prefs);
        if (typeof p.speed === "number") setSpeedState(p.speed);
        if (typeof p.volume === "number") setVolumeState(p.volume);
        if (typeof p.muted === "boolean") setMuted(p.muted);
      }
    } catch {
      /* private mode */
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

  useEffect(() => {
    if (!sleepTimer || sleepTimer <= 0) return;
    const timer = setTimeout(() => {
      audioRef.current?.pause();
      window.speechSynthesis?.cancel();
      setPlaying(false);
      setSleepTimerState(null);
      setNote("Sleep timer finished. Playback stopped.");
    }, sleepTimer * 60 * 1000);
    return () => clearTimeout(timer);
  }, [sleepTimer]);

  const setSpeed = useCallback((nextSpeed: number) => {
    setSpeedState(nextSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify({ speed: nextSpeed, volume, muted }));
    } catch {
      /* ignore */
    }
  }, [volume, muted]);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify({ speed, volume: clamped, muted }));
    } catch {
      /* ignore */
    }
  }, [speed, muted]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      try {
        window.localStorage.setItem(PREFS_KEY, JSON.stringify({ speed, volume, muted: next }));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, [speed, volume]);

  const setSleepTimer = useCallback((minutes: number | null) => {
    setSleepTimerState(minutes);
    if (minutes !== null) {
      setNote(`Sleep timer: ${minutes}m`);
    } else {
      setNote("");
    }
  }, []);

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
    utterance.rate = speed;
    utterance.onend = () => setPlaying(false);
    utterance.onerror = () => setPlaying(false);
    setPlaying(true);
    setNote("Read aloud uses the browser voice. Open the reader for the chapter.");
    window.speechSynthesis.speak(utterance);
  }, [speed]);

  const present = useCallback((book: PlayableBook, nextNote?: string) => {
    if (trackIdRef.current !== book.id) {
      audioRef.current?.pause();
      window.speechSynthesis?.cancel();
      setPlaying(false);
    }
    trackIdRef.current = book.id;
    setTrack((current) => {
      if (current?.id === book.id) {
        return {
          ...current,
          title: book.title,
          author: book.author,
          coverUrl: book.cover_url || current.coverUrl,
          librivoxUrl: book.librivox_url,
        };
      }
      return {
        id: book.id,
        title: book.title,
        author: book.author,
        coverUrl: book.cover_url,
        gutenbergId: book.gutenberg_id,
        librivoxUrl: book.librivox_url,
        mode: book.librivox_url ? "audio" : "tts",
        position: 0,
      };
    });
    if (nextNote) setNote(nextNote);
  }, []);

  const registerListen = useCallback((bridge: ListenBridge) => {
    listenRef.current = bridge;
    return () => {
      if (listenRef.current === bridge) listenRef.current = null;
    };
  }, []);

  const reportListen = useCallback((active: boolean, nextNote: string, pos?: number, dur?: number) => {
    if (active) audioRef.current?.pause();
    setPlaying(active);
    setNote(nextNote);
    if (typeof pos === "number") setPosition(pos);
    if (typeof dur === "number" && Number.isFinite(dur)) setDuration(dur);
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
    if (listenRef.current?.id === track.id) {
      listenRef.current.toggle();
      return;
    }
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
    if (track && listenRef.current?.id === track.id && listenRef.current.seek) {
      listenRef.current.seek(ratio);
      return;
    }
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    audio.currentTime = Math.min(audio.duration, Math.max(0, ratio * audio.duration));
  }, [track]);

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
    speed,
    volume,
    muted,
    sleepTimer,
    play,
    present,
    registerListen,
    reportListen,
    toggle,
    setMode,
    seek,
    setSpeed,
    setVolume,
    toggleMute,
    setSleepTimer,
    registerReader,
  }), [duration, mode, muted, note, play, playing, position, present, registerListen, registerReader, reportListen, seek, setMode, setSleepTimer, setSpeed, setVolume, sleepTimer, speed, toggle, toggleMute, track, volume]);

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
