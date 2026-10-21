import { FOUNDING_COHORT_LIMIT } from "@/lib/campaign/halloween";
import { withDb } from "@/lib/db-ready";

export interface SeatLedger {
  limit: number;
  taken: number;
  remaining: number;
}

/** Live count from FoundingSeat rows with status paid. Null when the ledger cannot be read. Never invents a number. */
export async function foundingSeats(): Promise<SeatLedger | null> {
  const result = await withDb((db) => db.foundingSeat.count({ where: { status: "paid" } }));
  if (!result.ok) return null;
  const taken = result.value;
  return {
    limit: FOUNDING_COHORT_LIMIT,
    taken,
    remaining: Math.max(0, FOUNDING_COHORT_LIMIT - taken),
  };
}

export async function seatForEmail(email: string): Promise<string | null> {
  const result = await withDb((db) => db.foundingSeat.findUnique({ where: { email: email.toLowerCase() } }));
  if (!result.ok || !result.value || result.value.status !== "paid") return null;
  return result.value.tier;
}
