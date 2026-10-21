import { cookies } from "next/headers";
import { isLocale, LOCALES, translate, type Locale, type MessageKey } from "@/lib/i18n/messages";

export type { Locale, MessageKey };
export { LOCALES, isLocale };

export async function getLocale(): Promise<Locale> {
  const jar = await cookies();
  const value = jar.get("ls_locale")?.value;
  return isLocale(value) ? value : "en";
}

export function t(locale: Locale, key: MessageKey): string {
  return translate(locale, key);
}

const NAV_KEYS: Record<string, MessageKey> = {
  "/": "nav.house",
  "/services": "nav.services",
  "/tiers": "nav.tiers",
  "/modules": "nav.modules",
  "/catalog": "nav.catalog",
  "/library": "nav.library",
  "/netherfiend/halloween": "nav.halloween",
  "/netherfiend/how-it-works": "nav.how",
};

export function navLabel(locale: Locale, href: string, fallback: string): string {
  const key = NAV_KEYS[href];
  return key ? t(locale, key) : fallback;
}
