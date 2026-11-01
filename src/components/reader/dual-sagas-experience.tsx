"use client";

import { useReaderMode, ReaderModeSwitch } from "@/components/reader/mode-switch";
import { ComicExperience } from "@/components/storefront/comic-experience";
import { SeriesIndex } from "@/components/studio/series-page";

export function DualSagasExperience() {
  const [mode, setMode] = useReaderMode("comic");

  return (
    <div className="relative min-h-screen">
      {/* Floating Mode Switcher Header */}
      <div className="sticky top-20 z-40 flex items-center justify-center py-3 px-4 bg-slate-950/40 backdrop-blur-md border-b border-sky-500/20 mb-4">
        <ReaderModeSwitch mode={mode} onChange={setMode} />
      </div>

      {/* Render Active Experience */}
      {mode === "comic" ? (
        <ComicExperience />
      ) : (
        <div className="max-w-6xl mx-auto px-4 py-6">
          <SeriesIndex />
        </div>
      )}
    </div>
  );
}
