export const FOUNDING_COHORT_LIMIT = 10;

/** 21 October 2026, 00:00 US Eastern, through 31 October 2026, 23:59:59 US Eastern. */
export const HALLOWEEN_START_MS = Date.parse("2026-10-21T00:00:00-04:00");
export const HALLOWEEN_END_MS = Date.parse("2026-10-31T23:59:59-04:00");

export type HalloweenPhase = "before" | "open" | "closed";

export function halloweenPhase(now: number): HalloweenPhase {
  if (now < HALLOWEEN_START_MS) return "before";
  if (now > HALLOWEEN_END_MS) return "closed";
  return "open";
}
