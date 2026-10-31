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
  "/sagas": "nav.sagas",
  "/netherfiend": "nav.netherfiend",
  "/seats": "nav.seats",
  "/library": "nav.library",
  "/letters": "nav.letters",
  "/festivals": "nav.festivals",
  "/search": "nav.search",
  "/directory": "nav.directory",
  "/linker": "nav.linker",
};

export function navLabel(locale: Locale, href: string, fallback: string): string {
  const key = NAV_KEYS[href];
  return key ? t(locale, key) : fallback;
}
