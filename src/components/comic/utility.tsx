"use client";

import { LanguageSwitcher } from "@/components/storefront/language-switcher";
import type { Locale } from "@/lib/i18n/messages";
import { ThemeToggle } from "./theme";

export function UtilityStrip({ locale }: { locale: Locale }) {
  return (
    <div className="cb-utility">
      <LanguageSwitcher locale={locale} />
      <ThemeToggle />
    </div>
  );
}
