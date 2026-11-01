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
      <body className="bg-black text-[#ff8800] font-mono overflow-hidden h-screen w-screen flex flex-col items-center justify-center p-4 selection:bg-[#ff8800]/30 selection:text-white">
        <div className="max-w-2xl w-full border-2 border-[#ff8800] p-8 md:p-12 relative shadow-[0_0_50px_rgba(255,136,0,0.4)] bg-[#020612]/95 backdrop-blur-md">
          {/* Tron Cyber Scanline Overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-15 bg-[linear-gradient(rgba(0,240,255,0)_50%,rgba(0,0,0,0.4)_50%),linear-gradient(90deg,rgba(255,136,0,0.08),rgba(0,240,255,0.04),rgba(255,136,0,0.08))] bg-size-[100%_2px,3px_100%]" />

          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 text-[#ff8800] drop-shadow-[0_0_20px_rgba(255,136,0,0.8)]">
            GRID_DERESOLUTION
          </h1>

          <div className="space-y-4 mb-8 text-sm md:text-base border-l-2 border-[#ff8800]/50 pl-4 text-amber-100/90">
            <p>
              A fatal de-resolution event has occurred at Grid vector 0x
              {error.digest?.substring(0, 8) || "UNKNOWN"}.
            </p>
            <p className="uppercase text-[#00f0ff] font-bold">Trace: {error.message}</p>
            <p className="text-[#ff8800]">
              The current program has been isolated to protect the integrity of the Sovereign Grid.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button
              onClick={() => reset()}
              className="px-6 py-3 bg-[#ff8800] text-black font-black hover:bg-white hover:text-black transition-all shadow-[0_0_20px_rgba(255,136,0,0.6)] uppercase tracking-wider rounded-lg"
            >
              Recompile_Grid
            </button>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 border border-[#00f0ff] text-[#00f0ff] hover:bg-[#00f0ff] hover:text-black transition-all shadow-[0_0_20px_rgba(0,240,255,0.4)] uppercase tracking-wider rounded-lg font-bold"
            >
              System_Reboot
            </button>
          </div>

          <div className="absolute bottom-2 right-2 text-[10px] text-cyan-400/60 font-mono">
            SYS_GRID_CODE: 0xFLYNN_ROOT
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
