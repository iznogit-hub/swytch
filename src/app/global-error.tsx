"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";
// We intentionally avoid complex UI components here to ensure stability during critical failures

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-[#080504] text-[#ff9b21] font-mono overflow-hidden h-screen w-screen flex flex-col items-center justify-center p-4 selection:bg-[#ff9b21]/30 selection:text-white">
        <div className="max-w-2xl w-full border border-white/10 p-8 md:p-12 relative rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.15)] bg-[#0e0806]/95 backdrop-blur-2xl">
          {/* Cyber Scanline Overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-15 rounded-3xl bg-[linear-gradient(rgba(56,189,248,0)_50%,rgba(0,0,0,0.4)_50%),linear-gradient(90deg,rgba(255,155,33,0.08),rgba(56,189,248,0.04),rgba(255,155,33,0.08))] bg-size-[100%_2px,3px_100%]" />

          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 text-[#ff9b21] drop-shadow-[0_0_20px_rgba(255,155,33,0.8)]">
            SYSTEM_DEVIATION
          </h1>

          <div className="space-y-4 mb-8 text-sm md:text-base border-l-2 border-[#ff9b21]/50 pl-4 text-amber-100/90">
            <p>
              An unexpected execution anomaly occurred at vector 0x
              {error.digest?.substring(0, 8) || "UNKNOWN"}.
            </p>
            <p className="uppercase text-[#38bdf8] font-bold">Trace: {error.message}</p>
            <p className="text-[#ff9b21]">
              The current session has been isolated to protect the integrity of the Sovereign Grid.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button
              onClick={() => reset()}
              className="px-6 py-3 bg-gradient-to-r from-[#ff9b21] to-[#cc2f0e] text-white font-bold hover:brightness-110 active:scale-95 transition-all shadow-[0_4px_20px_rgba(255,155,33,0.4),inset_0_1px_0_rgba(255,255,255,0.4)] uppercase tracking-wider rounded-2xl"
            >
              Recompile Grid
            </button>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-gradient-to-r from-sky-400 to-cyan-500 text-[#080504] font-bold hover:brightness-110 active:scale-95 transition-all shadow-[0_4px_20px_rgba(56,189,248,0.4),inset_0_1px_0_rgba(255,255,255,0.5)] uppercase tracking-wider rounded-2xl"
            >
              System Reboot
            </button>
          </div>

          <div className="absolute bottom-4 right-6 text-[10px] text-[#38bdf8]/70 font-mono tracking-widest">
            // SYS_GRID_CODE: 0xLOYALTIES_ROOT
          </div>
        </div>

        <style jsx global>{`
          @keyframes glitch {
            0% {
              transform: translate(0);
            }
            20% {
              transform: translate(-2px, 2px);
            }
            40% {
              transform: translate(-2px, -2px);
            }
            60% {
              transform: translate(2px, 2px);
            }
            80% {
              transform: translate(2px, -2px);
            }
            100% {
              transform: translate(0);
            }
          }
          .glitch-text {
            animation: glitch 0.5s infinite;
            text-shadow: 2px 2px #500000;
          }
        `}</style>
      </body>
    </html>
  );
}
