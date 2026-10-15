import { shelfLabel, type ShelfState } from "@/lib/nazarick/availability";

export function ShelfBadge({ state }: { state: ShelfState | null }) {
  const label = shelfLabel(state);
  if (!label || !state) return null;
  return <span className={state === "available" ? "nz-live" : "nz-soon"}>{label}</span>;
}
