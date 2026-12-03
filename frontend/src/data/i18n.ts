/**
 * Single source of truth for the languages the site supports.
 * Adding a code here makes every `Localized` value in the data layer (and the
 * UI language registry) require a translation for it at compile time.
 */
export const SUPPORTED_LANGUAGES = ["en", "es", "fr", "de"] as const;

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number];

/** Fallback used when a requested language code is unknown. */
export const DEFAULT_LANGUAGE: LanguageCode = "en";

/** One value per supported language, e.g. `{ en: "Desktop", es: "Escritorio", fr: "Bureau", de: "Desktop" }`. */
export type Localized<T = string> = Record<LanguageCode, T>;

export const isLanguageCode = (code: string): code is LanguageCode =>
  (SUPPORTED_LANGUAGES as readonly string[]).includes(code);

/** Picks the value for `code`, falling back to the default language for unknown codes. */
export const localize = <T>(value: Localized<T>, code: string): T =>
  value[isLanguageCode(code) ? code : DEFAULT_LANGUAGE];

/** Shown as the end of an ongoing period, e.g. "04.2026 — Present". */
export const PRESENT_LABEL: Localized = {
  en: "Present",
  es: "Presente",
  fr: "Présent",
  de: "Heute",
};
