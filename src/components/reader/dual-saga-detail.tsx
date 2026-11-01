"use client";

import { useReaderMode, ReaderModeSwitch } from "@/components/reader/mode-switch";
import { ForensicComicViewer } from "@/components/comic/forensic-comic-viewer";
import { SeriesChapter } from "@/components/studio/series-page";
import type { DetailedSaga } from "@/config/sagas-detail";

interface DualSagaDetailProps {
  slug: string;
  saga: DetailedSaga;
}

export function DualSagaDetail({ slug, saga }: DualSagaDetailProps) {
  const [mode, setMode] = useReaderMode("comic");

  return (
    <div className="relative min-h-screen">
      {/* Floating Mode Switcher Header */}
      <div className="sticky top-20 z-40 flex items-center justify-center py-3 px-4 bg-slate-950/40 backdrop-blur-md border-b border-sky-500/20 mb-4">
        <ReaderModeSwitch mode={mode} onChange={setMode} />
      </div>

      {/* Render Active Experience */}
      {mode === "comic" ? (
        <ForensicComicViewer saga={saga} />
      ) : (
        <div className="max-w-5xl mx-auto px-4 py-6">
          <SeriesChapter slug={slug} />
        </div>
      )}
    </div>
  );
}
