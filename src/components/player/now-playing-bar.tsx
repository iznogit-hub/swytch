"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Pause, Play } from "lucide-react";
import { isListeningPath } from "@/components/shell/listening-paths";
import { mediaKind, usePlayer } from "./player-provider";

export function NowPlayingBar() {
  const pathname = usePathname() || "/";
  const { track, mode, playing, position, duration, note, toggle, setMode, seek } = usePlayer();
  const listening = isListeningPath(pathname);
  if (!track && !listening) return null;

  const kind = mediaKind(track?.librivoxUrl ?? null);
  const catalog = mode === "audio" && kind === "catalog";
  const stream = mode === "audio" && kind === "stream" && duration > 0;
  const ratio = stream ? position / duration : 0;

  return (
    <div className={`ls-now ${listening ? "ls-now-lift" : ""}`} role="region" aria-label="Now playing">
      {track ? (
        <>
          <Link href={`/library/${track.id}`} className="ls-now-cover">
            {track.coverUrl ? (
              <Image src={track.coverUrl} alt="" width={56} height={84} unoptimized />
            ) : null}
          </Link>
          <div className="ls-now-meta">
            <strong>{track.title}</strong>
            <span>{track.author}</span>
            {note ? <em>{note}</em> : null}
          </div>
          <div className="ls-now-transport">
            <button type="button" className="ls-now-play" onClick={toggle} aria-label={catalog ? "Open LibriVox" : playing ? "Pause" : "Play"}>
              {playing && !catalog ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{catalog ? "Opens LibriVox" : playing ? "Pause" : "Play"}</span>
            </button>
            {stream ? (
              <input
                className="ls-now-seek"
                type="range"
                min={0}
                max={1000}
                value={Math.round(ratio * 1000)}
                aria-label="Seek"
                onChange={(event) => seek(Number(event.target.value) / 1000)}
              />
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
