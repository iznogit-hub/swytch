import { setLocale } from "@/lib/i18n/actions";
import { translate, type Locale } from "@/lib/i18n/messages";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  return (
    <form action={setLocale} className="ls-lang" aria-label={translate(locale, "nav.lang")}>
      {(["en", "es", "hi"] as const).map((code) => (
        <button key={code} type="submit" name="locale" value={code} aria-pressed={locale === code} lang={code}>
          {code === "en" ? "EN" : code === "es" ? "ES" : "HI"}
        </button>
      ))}
    </form>
  );
}
