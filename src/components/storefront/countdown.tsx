"use client";

import { useEffect, useState } from "react";

function parts(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

export function Countdown({ endsAt }: { endsAt: number }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  const shown = parts(now === null ? 0 : endsAt - now);
  const closed = now !== null && now > endsAt;
  const label = closed
    ? "The vigil has closed."
    : `${shown.days} days, ${shown.hours} hours, ${shown.minutes} minutes, ${shown.seconds} seconds remaining.`;
  return (
    <div className="ls-vigil-clock" role="timer" aria-live="polite" aria-atomic="true">
      {closed ? (
        <p>The vigil has closed.</p>
      ) : (
        <ol>
          {(
            [
              ["Days", shown.days],
              ["Hours", shown.hours],
              ["Minutes", shown.minutes],
              ["Seconds", shown.seconds],
            ] as const
          ).map(([name, value]) => (
            <li key={name}>
              <strong>{now === null ? "—" : String(value).padStart(2, "0")}</strong>
              <span>{name}</span>
            </li>
          ))}
        </ol>
      )}
      <p className="ls-sr">{label}</p>
    </div>
  );
}
