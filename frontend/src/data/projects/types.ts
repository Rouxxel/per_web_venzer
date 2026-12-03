import type { ProjectClassification } from "../classifications";
import type { Localized } from "../i18n";
import type { ProjectId } from "./index";

export interface ProjectLinks {
  github?: string;
  /** Rendered as "Showcase"; YouTube links also enable the in-card video player. */
  demo?: string;
  /** Rendered as "Live demo". */
  live_demo?: string;
}

/** Authoring shape: one file per project under `entries/`. */
export interface ProjectEntry {
  /** Stable kebab-case identifier, used for card ids, UI state and experience links. */
  id: string;
  /** Display title (shown as-is in every language). */
  title: string;
  /** Path relative to `public/`, with a leading slash. */
  image?: string;
  tags: readonly string[];
  classifications: readonly ProjectClassification[];
  links?: ProjectLinks;
  /** Card description in every supported language. */
  description: Localized;
}

/** Runtime shape consumed by components, with one language resolved. */
export interface Project {
  id: ProjectId;
  title: string;
  description: string;
  tags: string[];
  classifications: ProjectClassification[];
  github?: string;
  demo?: string;
  live_demo?: string;
  image?: string;
}

/**
 * Identity helper for project entry files: provides type checking and
 * autocompletion, and keeps `id` as a literal type so `ProjectId` is a union.
 */
export const defineProject = <const Id extends string>(entry: ProjectEntry & { id: Id }) => entry;
