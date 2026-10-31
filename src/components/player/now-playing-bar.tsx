"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Pause, Play, Volume2, VolumeX, Moon, Gauge } from "lucide-react";
import { isListeningPath } from "@/components/shell/listening-paths";
import { formatTime, mediaKind, usePlayer } from "./player-provider";

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];
const SLEEP_MINUTES: (number | null)[] = [null, 15, 30, 45, 60];

export function NowPlayingBar() {
  const pathname = usePathname() || "/";
  const {
    track,
    mode,
    playing,
    position,
    duration,
    note,
    speed,
    muted,
    sleepTimer,
    toggle,
    setMode,
    seek,
    setSpeed,
    toggleMute,
    setSleepTimer,
  } = usePlayer();
  const listening = isListeningPath(pathname);
  if (!track && !listening) return null;

  const kind = mediaKind(track?.librivoxUrl ?? null);
  const catalog = mode === "audio" && kind === "catalog";
  const stream = mode === "audio" && kind === "stream" && duration > 0;
  const ratio = stream ? position / duration : 0;

  function cycleSpeed() {
    const currentIndex = SPEEDS.indexOf(speed);
    const nextIndex = (currentIndex + 1) % SPEEDS.length;
    setSpeed(SPEEDS[nextIndex] ?? 1);
  }

  function cycleSleep() {
    const currentIndex = SLEEP_MINUTES.indexOf(sleepTimer);
    const nextIndex = (currentIndex + 1) % SLEEP_MINUTES.length;
    setSleepTimer(SLEEP_MINUTES[nextIndex] ?? null);
  }

  return (
    <div className={`ls-now ${listening ? "ls-now-lift" : ""}`} role="region" aria-label="Now playing bar">
      {track ? (
        <>
          <Link href={`/library/${track.id}`} className="ls-now-cover" aria-label={`View album for ${track.title}`}>
            {track.coverUrl ? (
              <Image src={track.coverUrl} alt={track.title} width={56} height={84} unoptimized />
            ) : null}
          </Link>
          <div className="ls-now-meta">
            <strong>{track.title}</strong>
            <span>{track.author}</span>
            {note ? <em>{note}</em> : null}
          </div>
          <div className="ls-now-transport">
            <button
              type="button"
              className="ls-now-play ls-touch-target"
              onClick={toggle}
              aria-label={catalog ? "Open LibriVox catalog" : playing ? "Pause playback" : "Start playback"}
            >
              {playing && !catalog ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{catalog ? "Opens LibriVox" : playing ? "Pause" : "Play"}</span>
            </button>

            {stream ? (
              <div className="flex items-center gap-2">
                <span className="ls-now-time" aria-hidden="true">
                  {formatTime(position)}
                </span>
                <input
                  className="ls-now-seek"
                  type="range"
                  min={0}
                  max={1000}
                  value={Math.round(ratio * 1000)}
                  aria-label="Seek track position"
                  aria-valuemin={0}
                  aria-valuemax={1000}
                  aria-valuenow={Math.round(ratio * 1000)}
                  aria-valuetext={`${formatTime(position)} of ${formatTime(duration)}`}
                  onChange={(event) => seek(Number(event.target.value) / 1000)}
                />
                <span className="ls-now-time" aria-hidden="true">
                  {formatTime(duration)}
                </span>
              </div>
            ) : null}

            {/* Playback Speed Controller */}
            <button
              type="button"
              className="ls-now-speed"
              onClick={cycleSpeed}
              title={`Playback speed: ${speed}x`}
              aria-label={`Current playback speed ${speed}x. Click to change.`}
            >
              <Gauge className="w-3.5 h-3.5" />
              <span>{speed}x</span>
            </button>

            {/* Sleep Timer */}
            <button
              type="button"
              className="ls-now-timer"
              onClick={cycleSleep}
              title={sleepTimer ? `Sleep in ${sleepTimer} minutes` : "Set sleep timer"}
              aria-label={sleepTimer ? `Sleep timer set for ${sleepTimer} minutes` : "Sleep timer disabled. Click to enable."}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>{sleepTimer ? `${sleepTimer}m` : "Off"}</span>
            </button>

            {/* Audio Mute / Unmute */}
            {stream ? (
              <button
                type="button"
                className="ls-now-vol-btn"
                onClick={toggleMute}
                aria-label={muted ? "Unmute audio" : "Mute audio"}
                title={muted ? "Unmute" : "Mute"}
              >
                {muted ? <VolumeX className="w-3.5 h-3.5 text-rose-500" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            ) : null}

            <div className="ls-now-modes" role="group" aria-label="Playback mode">
              <button type="button" aria-pressed={mode === "audio"} onClick={() => setMode("audio")}>
                Audio (LibriVox)
              </button>
              <button type="button" aria-pressed={mode === "tts"} onClick={() => setMode("tts")}>
                Read aloud (TTS)
              </button>
            </div>
          </div>
          <div className="ls-now-links">
            <Link href={`/library/${track.id}`}>Album</Link>
            <Link href={`/read/pd-${track.gutenbergId}`}>Read</Link>
          </div>
        </>
      ) : (
        <p className="ls-now-empty">Nothing on the spindle. Play a title from the shelf.</p>
      )}
    </div>
  );
}
