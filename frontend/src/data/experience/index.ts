import { DEFAULT_LANGUAGE, PRESENT_LABEL, isLanguageCode, type LanguageCode } from "../i18n";
import type { ExperienceEntry } from "./types";
import beeing from "./entries/beeing";
import langdrill from "./entries/langdrill";
import siemens from "./entries/siemens";
import bscSoftwareEngineering from "./entries/bsc-software-engineering";

export type { ExperienceEntry, ExperienceEntryDefinition, ExperienceType } from "./types";

/**
 * Timeline order (top = first entry shown).
 * To add an entry: create `entries/<id>.ts` and add it here at the desired position.
 */
export const EXPERIENCE_ENTRIES = [
  beeing,
  langdrill,
  siemens,
  bscSoftwareEngineering,
] as const;

export type ExperienceId = (typeof EXPERIENCE_ENTRIES)[number]["id"];

const PERIOD_SEPARATOR = " — ";

const toExperienceEntry = (
  entry: (typeof EXPERIENCE_ENTRIES)[number],
  code: LanguageCode,
): ExperienceEntry => ({
  id: entry.id,
  type: entry.type,
  title: entry.title[code],
  company: typeof entry.company === "string" ? entry.company : entry.company[code],
  location: entry.location[code],
  period: `${entry.period.start}${PERIOD_SEPARATOR}${entry.period.end ?? PRESENT_LABEL[code]}`,
  description: entry.description[code],
  link: entry.link,
  relatedProjectId: entry.relatedProjectId,
});

const entriesByLanguage = new Map<LanguageCode, ExperienceEntry[]>();

/** Returns language-specific experience entries, with English fallback for unknown codes. */
export const getExperienceByLanguage = (languageCode: string): ExperienceEntry[] => {
  const code = isLanguageCode(languageCode) ? languageCode : DEFAULT_LANGUAGE;
  let entries = entriesByLanguage.get(code);
  if (!entries) {
    entries = EXPERIENCE_ENTRIES.map((entry) => toExperienceEntry(entry, code));
    entriesByLanguage.set(code, entries);
  }
  return entries;
};
