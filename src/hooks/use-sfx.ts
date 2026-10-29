"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Real Web Audio / HTMLAudio Sound Effects Engine
export function useSfx() {
  const [muted, setMuted] = useState(false);
  const audioCache = useRef<Record<string, HTMLAudioElement>>({});

  useEffect(() => {
    // Check saved audio preference
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("ls_sfx_muted");
      if (saved === "true") setMuted(true);
    }
  }, []);

  useEffect(() => {
    if (!muted) return;
    Object.values(audioCache.current).forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
    });
  }, [muted]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (typeof window !== "undefined") {
        localStorage.setItem("ls_sfx_muted", String(next));
      }
      return next;
    });
  }, []);

  const play = useCallback(
    (type: "click" | "hover" | "success" | "error" | "off" | string) => {
      if (muted || typeof window === "undefined") return;

      try {
        const soundMap: Record<string, string> = {
          click: "/sounds/click.mp3",
          hover: "/sounds/hover.mp3",
          success: "/sounds/success.mp3",
          error: "/sounds/error.mp3",
          off: "/sounds/off.mp3",
        };

        const file = soundMap[type] || "/sounds/click.mp3";
        let audio = audioCache.current[file];
        if (!audio) {
          audio = new Audio(file);
          audio.preload = "none";
          audio.volume = type === "hover" ? 0.08 : type === "success" ? 0.28 : 0.18;
          audioCache.current[file] = audio;
        }

        audio.currentTime = 0;
        audio.play().catch(() => {
          // Autoplay policy or interaction required
        });
      } catch {
        // Safe failover
      }
    },
    [muted]
  );

  return { play, muted, toggleMute };
}
