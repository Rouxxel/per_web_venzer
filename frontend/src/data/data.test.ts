// @vitest-environment node
/**
 * Data integrity checks for src/data: things the type system cannot catch
 * (empty placeholders, missing files, unregistered entries, broken references).
 */
import { describe, expect, it } from "vitest";
import {
  CONTEXT_OPTIONS,
  DOMAIN_TECH_OPTIONS,
  INDUSTRY_THEME_OPTIONS,
  getProjectFilterLocalization,
} from "./classifications";
import { EXPERIENCE_ENTRIES } from "./experience";
import { SUPPORTED_LANGUAGES, type Localized } from "./i18n";
import { PROJECT_ENTRIES, getProjectById, type ProjectId } from "./projects";

/** Paths of every file under public/, as the site serves them (e.g. "/images/ctas/CTAS_512.jpg"). */
const PUBLIC_FILES = new Set(
  Object.keys(import.meta.glob("../../public/**/*")).map((path) => path.replace(/^\.\.\/\.\.\/public/, "")),
);
const KEBAB_CASE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MONTH_YEAR = /^(0[1-9]|1[0-2])\.\d{4}$/;

const isBlank = (value: string) => value.trim() === "";
const blankLanguages = (value: Localized) => SUPPORTED_LANGUAGES.filter((code) => isBlank(value[code]));
const duplicates = (values: readonly string[]) => values.filter((v, i) => values.indexOf(v) !== i);
const isHttpsUrl = (value: string) => {
  try {
    return new URL(value).protocol === "https:" && !/\s/.test(value);
  } catch {
    return false;
  }
};

/** Default export of every file in an entries folder, keyed by filename without extension. */
const modulesByFilename = (modules: Record<string, { default: { id: string } }>) =>
  Object.fromEntries(
    Object.entries(modules).map(([path, mod]) => [path.split("/").pop()!.replace(/\.ts$/, ""), mod.default]),
  );

/** Every file in `entries/` must be registered in the index list, and vice versa. */
function expectRegistration(
  label: string,
  files: Record<string, { id: string }>,
  registered: readonly { id: string }[],
) {
  for (const [filename, entry] of Object.entries(files)) {
    expect(entry.id, `${label}: entries/${filename}.ts must export id "${filename}"`).toBe(filename);
  }
  const fileIds = Object.keys(files).sort();
  const registeredIds = registered.map((entry) => entry.id).sort();
  const notRegistered = fileIds.filter((id) => !registeredIds.includes(id));
  const missingFile = registeredIds.filter((id) => !fileIds.includes(id));
  expect(notRegistered, `${label}: files in entries/ not listed in index.ts`).toEqual([]);
  expect(missingFile, `${label}: entries listed in index.ts without a matching file`).toEqual([]);
}

describe("projects", () => {
  const ids = PROJECT_ENTRIES.map((p) => p.id);

  it("every entry file is registered in projects/index.ts (and ids match filenames)", () => {
    const files = modulesByFilename(import.meta.glob("./projects/entries/*.ts", { eager: true }));
    expectRegistration("projects", files, PROJECT_ENTRIES);
  });

  it("ids are unique and kebab-case", () => {
    expect(duplicates(ids)).toEqual([]);
    expect(ids.filter((id) => !KEBAB_CASE.test(id))).toEqual([]);
  });

  it("titles are unique and not blank", () => {
    const titles = PROJECT_ENTRIES.map((p) => p.title);
    expect(duplicates(titles)).toEqual([]);
    expect(PROJECT_ENTRIES.filter((p) => isBlank(p.title)).map((p) => p.id)).toEqual([]);
  });

  it.each(PROJECT_ENTRIES.map((p) => [p.id, p] as const))("%s: description is filled in every language", (_, p) => {
    expect(blankLanguages(p.description)).toEqual([]);
  });

  it("tags are non-empty strings and not duplicated within a project", () => {
    const problems = PROJECT_ENTRIES.flatMap((p) => [
      ...(p.tags.length === 0 ? [`${p.id}: no tags`] : []),
      ...p.tags.filter(isBlank).map(() => `${p.id}: blank tag`),
      ...duplicates(p.tags).map((t) => `${p.id}: duplicate tag "${t}"`),
    ]);
    expect(problems).toEqual([]);
  });

  it("every image starts with '/' and exists under public/", () => {
    const problems = PROJECT_ENTRIES.flatMap((p) => {
      if (p.image === undefined) return [];
      if (!p.image.startsWith("/")) return [`${p.id}: "${p.image}" must start with "/"`];
      return PUBLIC_FILES.has(p.image) ? [] : [`${p.id}: public${p.image} not found`];
    });
    expect(problems).toEqual([]);
  });

  it("every link is a valid https URL", () => {
    const problems = PROJECT_ENTRIES.flatMap((p) =>
      Object.entries(p.links ?? {})
        .filter(([, url]) => !isHttpsUrl(url))
        .map(([key, url]) => `${p.id}.links.${key}: "${url}"`),
    );
    expect(problems).toEqual([]);
  });

  it("every project has a Domain and a Context classification (needed by focus filters)", () => {
    const domain = new Set<string>(DOMAIN_TECH_OPTIONS);
    const context = new Set<string>(CONTEXT_OPTIONS);
    const problems = PROJECT_ENTRIES.flatMap((p) => [
      ...(p.classifications.some((c) => domain.has(c)) ? [] : [`${p.id}: no Domain / Technical classification`]),
      ...(p.classifications.some((c) => context.has(c)) ? [] : [`${p.id}: no Context / Origin classification`]),
      ...duplicates(p.classifications).map((c) => `${p.id}: duplicate classification "${c}"`),
    ]);
    expect(problems).toEqual([]);
  });
});

describe("classifications", () => {
  it.each(SUPPORTED_LANGUAGES)("%s: every filter label and option label is filled", (code) => {
    const ui = getProjectFilterLocalization(code);
    expect(Object.entries(ui.labels).filter(([, v]) => isBlank(v))).toEqual([]);
    for (const [options, labels] of [
      [DOMAIN_TECH_OPTIONS, ui.domainOptions],
      [CONTEXT_OPTIONS, ui.contextOptions],
      [INDUSTRY_THEME_OPTIONS, ui.industryOptions],
    ] as const) {
      expect(labels).toHaveLength(options.length);
      expect(options.filter((_, i) => isBlank(labels[i] ?? ""))).toEqual([]);
    }
  });
});

describe("experience", () => {
  it("every entry file is registered in experience/index.ts (and ids match filenames)", () => {
    const files = modulesByFilename(import.meta.glob("./experience/entries/*.ts", { eager: true }));
    expectRegistration("experience", files, EXPERIENCE_ENTRIES);
  });

  it("ids are unique and kebab-case", () => {
    const ids = EXPERIENCE_ENTRIES.map((e) => e.id);
    expect(duplicates(ids)).toEqual([]);
    expect(ids.filter((id) => !KEBAB_CASE.test(id))).toEqual([]);
  });

  it.each(EXPERIENCE_ENTRIES.map((e) => [e.id, e] as const))("%s: text fields are filled in every language", (_, e) => {
    expect(blankLanguages(e.title)).toEqual([]);
    expect(blankLanguages(e.location)).toEqual([]);
    expect(blankLanguages(e.description)).toEqual([]);
    if (typeof e.company === "string") expect(isBlank(e.company)).toBe(false);
    else expect(blankLanguages(e.company)).toEqual([]);
  });

  it("periods are MM.YYYY and never end before they start", () => {
    const toMonths = (value: string) => {
      const [month, year] = value.split(".").map(Number);
      return year * 12 + month;
    };
    const problems = EXPERIENCE_ENTRIES.flatMap(({ id, period }) => {
      if (!MONTH_YEAR.test(period.start)) return [`${id}: start "${period.start}"`];
      if (period.end === undefined) return [];
      if (!MONTH_YEAR.test(period.end)) return [`${id}: end "${period.end}"`];
      return toMonths(period.end) < toMonths(period.start) ? [`${id}: ends before it starts`] : [];
    });
    expect(problems).toEqual([]);
  });

  it("links are valid https URLs", () => {
    const problems = EXPERIENCE_ENTRIES.filter((e) => e.link !== undefined && !isHttpsUrl(e.link)).map(
      (e) => `${e.id}: "${e.link}"`,
    );
    expect(problems).toEqual([]);
  });

  it("every relatedProjectId points to an existing project", () => {
    const problems = EXPERIENCE_ENTRIES.filter(
      (e) => e.relatedProjectId !== undefined && getProjectById(e.relatedProjectId as ProjectId) === undefined,
    ).map((e) => `${e.id} -> ${e.relatedProjectId}`);
    expect(problems).toEqual([]);
  });
});
