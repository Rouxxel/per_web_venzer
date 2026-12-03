/**
 * One-off generator for the data-layer reorganization (Phase 5).
 * Merges the four per-language arrays in src/data/experience.ts into
 * src/data/experience/entries/<id>.ts plus src/data/experience/index.ts.
 * Fields that must be identical across languages are verified; aborts on any mismatch.
 */
import { createServer } from "vite";
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = join(root, "src", "data", "experience.ts");
const outDir = join(root, "src", "data", "experience");
const LANGS = ["en", "es", "fr", "de"];
const SEP = " — ";

/** Ids per English company name. */
const IDS = {
  Beeing: "beeing",
  "Langdrill (Startup)": "langdrill",
  "Siemens AG": "siemens",
  "University of Europe for Applied Sciences": "bsc-software-engineering",
};

/**
 * Decision recorded in Phase 0.1: the Beeing role ended 11.2026.
 * ES/FR/DE currently say it is ongoing; the English end date wins for this entry only.
 */
const PERIOD_END_OVERRIDES = { beeing: "11.2026" };

const DATE = /^\d{2}\.\d{4}$/;
const q = (s) => JSON.stringify(s);
const toVar = (id) => id.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const fail = (msg) => {
  throw new Error(msg);
};

const server = await createServer({
  root, logLevel: "error", appType: "custom",
  server: { middlewareMode: true, hmr: false, ws: false },
});

try {
  const mod = await server.ssrLoadModule("/src/data/experience.ts");
  const byLang = Object.fromEntries(LANGS.map((l) => [l, mod[`experience_${l}`]]));
  for (const l of LANGS) {
    if (!Array.isArray(byLang[l])) fail(`experience_${l} missing`);
    if (byLang[l].length !== byLang.en.length) fail(`experience_${l} has ${byLang[l].length} entries, en has ${byLang.en.length}`);
  }

  // Commented-out lines per English entry (source text), carried over verbatim.
  const lines = readFileSync(sourcePath, "utf-8").replace(/\r/g, "").split("\n");
  const enStart = lines.findIndex((l) => l.startsWith("export const experience_en"));
  const enEnd = lines.findIndex((l, i) => i > enStart && l === "];");
  const blockStarts = [];
  for (let i = enStart; i < enEnd; i++) if (lines[i] === "  {") blockStarts.push(i);
  if (blockStarts.length !== byLang.en.length) fail(`Found ${blockStarts.length} English blocks`);
  const commentsFor = (i) =>
    lines
      .slice(blockStarts[i], blockStarts[i + 1] ?? enEnd)
      .map((l) => l.trim())
      .filter((l) => l.startsWith("//"))
      .map((l) => (/^\/\/\s*link\s*:/.test(l) ? l : fail(`Unexpected comment: ${l}`)));
  // Comments in other languages would be lost; make sure there are none.
  for (const l of LANGS.slice(1)) {
    const s = lines.findIndex((x) => x.startsWith(`export const experience_${l}`));
    const e = lines.findIndex((x, i) => i > s && x === "];");
    const extra = lines.slice(s, e).filter((x) => x.trim().startsWith("//"));
    if (extra.length) fail(`Comments inside experience_${l}: ${extra.join(" | ")}`);
  }

  const decisions = [];
  const entries = byLang.en.map((en, i) => {
    const all = LANGS.map((l) => byLang[l][i]);
    const id = IDS[en.company] ?? fail(`No id for company "${en.company}"`);

    const unknown = Object.keys(en).filter(
      (k) => !["title", "company", "location", "link", "period", "description", "type", "relatedProjectId"].includes(k),
    );
    if (unknown.length) fail(`Unknown fields in ${id}: ${unknown}`);

    for (const field of ["type", "link", "relatedProjectId"]) {
      const values = new Set(all.map((e) => q(e[field])));
      if (values.size !== 1) fail(`${id}.${field} differs across languages: ${[...values]}`);
    }

    // period: start must match everywhere; end must match or be the language's "ongoing" word
    const parts = all.map((e) => e.period.split(SEP));
    if (parts.some((p) => p.length !== 2)) fail(`${id}: unexpected period format`);
    const starts = new Set(parts.map((p) => p[0]));
    if (starts.size !== 1 || !DATE.test(parts[0][0])) fail(`${id}: period start differs or is invalid`);
    const ends = parts.map((p) => p[1]);
    let end;
    if (PERIOD_END_OVERRIDES[id]) {
      end = PERIOD_END_OVERRIDES[id];
      decisions.push(`${id}: end = ${end} (was ${LANGS.map((l, j) => `${l} "${ends[j]}"`).join(", ")})`);
    } else if (ends.every((e) => DATE.test(e))) {
      if (new Set(ends).size !== 1) fail(`${id}: period end differs across languages: ${ends}`);
      end = ends[0];
    } else if (ends.every((e) => !DATE.test(e))) {
      end = undefined; // ongoing
    } else {
      fail(`${id}: mixed ongoing/ended periods ${ends}; add a PERIOD_END_OVERRIDES decision`);
    }

    const companies = new Set(all.map((e) => e.company));
    const localized = (field) => [
      `  ${field}: {`,
      ...LANGS.map((l, j) => `    ${l}: ${q(all[j][field])},`),
      `  },`,
    ];

    const file = [
      `import { defineExperience } from "../types";`,
      ``,
      `export default defineExperience({`,
      `  id: ${q(id)},`,
      `  type: ${q(en.type)},`,
      `  period: { start: ${q(parts[0][0])}${end ? `, end: ${q(end)}` : ""} },`,
      ...(en.link !== undefined ? [`  link: ${q(en.link)},`] : []),
      ...commentsFor(i).map((c) => `  ${c}`),
      ...(en.relatedProjectId !== undefined ? [`  relatedProjectId: ${q(en.relatedProjectId)},`] : []),
      ...(companies.size === 1 ? [`  company: ${q(en.company)},`] : localized("company")),
      ...localized("title"),
      ...localized("location"),
      ...localized("description"),
      `});`,
      ``,
    ].join("\n");
    return { id, file, comments: commentsFor(i).length };
  });

  mkdirSync(join(outDir, "entries"), { recursive: true });
  for (const e of entries) writeFileSync(join(outDir, "entries", `${e.id}.ts`), e.file);

  const index = `import { DEFAULT_LANGUAGE, PRESENT_LABEL, isLanguageCode, type LanguageCode } from "../i18n";
import type { ExperienceEntry } from "./types";
${entries.map((e) => `import ${toVar(e.id)} from "./entries/${e.id}";`).join("\n")}

export type { ExperienceEntry, ExperienceEntryDefinition, ExperienceType } from "./types";

/**
 * Timeline order (top = first entry shown).
 * To add an entry: create \`entries/<id>.ts\` and add it here at the desired position.
 */
export const EXPERIENCE_ENTRIES = [
${entries.map((e) => `  ${toVar(e.id)},`).join("\n")}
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
  period: \`\${entry.period.start}\${PERIOD_SEPARATOR}\${entry.period.end ?? PRESENT_LABEL[code]}\`,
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
`;
  writeFileSync(join(outDir, "index.ts"), index);

  console.log(`Generated ${entries.length} entries + index.ts`);
  for (const e of entries) console.log(`  ${e.id}${e.comments ? ` (${e.comments} commented line(s) kept)` : ""}`);
  for (const d of decisions) console.log(`  decision applied -> ${d}`);
} finally {
  await server.close();
}
