"use client";

import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";

export default function NazarickError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <div className="nz-wrap">
      <p className="nz-kicker">The page tore</p>
      <h1 className="nz-display">Something failed while this leaf was opening.</h1>
      <p className="nz-lede">The error was sent to the monitor when a Sentry DSN is configured.</p>
      <button type="button" className="nz-btn" onClick={() => reset()}>Try this page again</button>
    </div>
  );
}
