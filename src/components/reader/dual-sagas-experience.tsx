"use client";

import { useReaderMode, ReaderModeSwitch } from "@/components/reader/mode-switch";
import { ComicExperience } from "@/components/storefront/comic-experience";
import { SeriesIndex } from "@/components/studio/series-page";

export function DualSagasExperience() {
  const [mode, setMode] = useReaderMode("comic");

  return (
    <div className="ls relative min-h-screen">
      {/* Floating Mode Switcher Header */}
      <div className="sticky top-20 z-40 flex items-center justify-center py-3 px-4 bg-[var(--color-bg-primary)]/85 backdrop-blur-3xl border-b border-[var(--color-border-glass)] shadow-sm mb-4">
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
