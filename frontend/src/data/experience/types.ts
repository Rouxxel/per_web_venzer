import type { Localized } from "../i18n";
import type { ProjectId } from "../projects";

export type ExperienceType = "work" | "education";

/** Authoring shape: one file per timeline entry under `entries/`. */
export interface ExperienceEntryDefinition {
  /** Stable kebab-case identifier (also the filename). */
  id: string;
  type: ExperienceType;
  /** "MM.YYYY" values; omit `end` for an ongoing role (shown as "Present" in each language). */
  period: { start: string; end?: string };
  link?: string;
  /** When set, the entry offers a "Go to project" link to this project card. */
  relatedProjectId?: ProjectId;
  title: Localized;
  /** Plain string when identical in every language. */
  company: Localized | string;
  location: Localized;
  description: Localized;
}

/** Runtime shape consumed by components, with one language resolved. */
export interface ExperienceEntry {
  id: string;
  title: string;
  company: string;
  location: string;
  link?: string;
  period: string;
  description: string;
  type: ExperienceType;
  /** When set, experience UI offers a link that scrolls to this project card. */
  relatedProjectId?: ProjectId;
}

/**
 * Identity helper for experience entry files: provides type checking and
 * autocompletion, and keeps `id` as a literal type so `ExperienceId` is a union.
 */
export const defineExperience = <const Id extends string>(
  entry: ExperienceEntryDefinition & { id: Id },
) => entry;
