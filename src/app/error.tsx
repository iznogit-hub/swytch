"use client";

import { useEffect } from "react";
import Link from "next/link";
import * as Sentry from "@sentry/nextjs";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
    console.error(error);
  }, [error]);

  return (
    <section className="st-page" style={{ padding: "12vh 24px" }}>
      <p className="st-kicker">Something went wrong</p>
      <h1>This page did not load.</h1>
      <p className="st-lede">{error.message || "Try again, or return home."}</p>
      {error.digest ? <p className="st-note">Reference {error.digest}</p> : null}
      <div className="st-actions">
        <button className="st-btn" type="button" onClick={() => reset()}>
          Try again
        </button>
        <Link className="st-btn st-btn-ghost" href="/">
          Home
        </Link>
      </div>
    </section>
  );
}
