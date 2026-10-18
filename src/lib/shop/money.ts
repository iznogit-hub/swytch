export type ShopCurrency = "INR" | "USD";

export interface QuotedItem {
  slug: string;
  title: string;
  quantity: number;
  unitMinor: number;
}

export type Quote =
  | { ok: true; currency: ShopCurrency; amountMinor: number; items: QuotedItem[] }
  | { ok: false; error: string };

export function formatMinor(amountMinor: number, currency: ShopCurrency): string {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amountMinor / 100);
}

export function minorToMajor(amountMinor: number): string {
  const whole = Math.trunc(amountMinor / 100);
  const frac = String(Math.abs(amountMinor % 100)).padStart(2, "0");
  return `${whole}.${frac}`;
}

export function majorToMinor(value: string | number): number | null {
  const text = String(value).trim();
  if (!/^\d+(\.\d{1,2})?$/.test(text)) return null;
  const [whole, frac = ""] = text.split(".");
  return Number(whole) * 100 + Number(frac.padEnd(2, "0"));
}
