/** Launch-newsletter labels. Prices are unchanged. */
export type ShelfState = "available" | "coming-soon";

const AVAILABLE = new Set(["B1", "A3"]);
const COMING_SOON = new Set(["A2", "D1", "D2", "E1", "E1+", "G2", "B4"]);

export function shelfState(moduleId: string): ShelfState | null {
  if (AVAILABLE.has(moduleId)) return "available";
  if (COMING_SOON.has(moduleId)) return "coming-soon";
  return null;
}

export function shelfLabel(state: ShelfState | null): string | null {
  if (state === "available") return "Available";
  if (state === "coming-soon") return "Coming soon";
  return null;
}

export const COMING_SOON_LINES = [
  "Per-author website, including the unlock rule (Plus, Pro, or any module priced at $29 or more)",
  "Free-chapter landing pages",
  "Author portal and reporting",
  "Telegram reader bot",
  "ARC team",
  "Inbox watch",
  "Cross-promo",
  "Reader-sentiment insights",
] as const;
