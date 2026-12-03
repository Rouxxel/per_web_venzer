/**
 * One-off generator for the data-layer reorganization (Phase 3).
 * Reads src/data/projects.ts (values via Vite, comments via source text) and writes
 * src/data/projects/entries/<id>.ts plus src/data/projects/index.ts.
 * Aborts on any mismatch instead of guessing.
 */
import { createServer } from "vite";
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = join(root, "src", "data", "projects.ts");
const outDir = join(root, "src", "data", "projects");
const LANGS = ["en", "es", "fr", "de"];
const LINK_KEYS = ["github", "demo", "live_demo"];

/** Ids that are not simply the slugified part of the title before " - ". */
const ID_OVERRIDES = {
  "Bachelor Thesis (Machine Learning)": "bachelor-thesis",
  "Emotional Detection Deep Learning model": "emotion-detection",
  "Drone sound detection Machine Learning models": "drone-sound-detection",
  "Machine Learning Models repository": "ml-models-repository",
  "Reusable code snippets in-repository": "code-snippets",
  "MAXergy app - Your green planer helper": "maxergy",
  "Atryon Chrome Extension - Your virtual try-on": "atryon",
  "Drone battery performance prediction system": "drone-battery-prediction",
  "VERITAS protocol PPAVI - Privacy first": "veritas-ppavi",
  "Personal portfolio website": "portfolio-website",
};

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const toId = (title) => ID_OVERRIDES[title] ?? slugify(title.split(" - ")[0]);
const toVar = (id) => id.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const q = (s) => JSON.stringify(s);

const server = await createServer({
  root, logLevel: "error", appType: "custom",
  server: { middlewareMode: true, hmr: false, ws: false },
});

try {
  const mod = await server.ssrLoadModule("/src/data/projects.ts");
  const byLang = Object.fromEntries(LANGS.map((l) => [l, mod.getProjectsByLanguage(l)]));
  const en = byLang.en;

  // ---- source-text parsing: one block per project inside projects_en ----
  const lines = readFileSync(sourcePath, "utf-8").replace(/\r/g, "").split("\n");
  const enStart = lines.findIndex((l) => l.startsWith("export const projects_en"));
  const enEnd = lines.findIndex((l, i) => i > enStart && l === "];");
  const titleIdx = [];
  for (let i = enStart; i < enEnd; i++) if (/^    title: "/.test(lines[i])) titleIdx.push(i);
  if (titleIdx.length !== en.length) throw new Error(`Found ${titleIdx.length} title lines, module has ${en.length} projects`);

  const ids = new Set();
  const entries = en.map((p, i) => {
    const block = lines.slice(titleIdx[i], titleIdx[i + 1] ?? enEnd);
    if (!block[0].includes(q(p.title))) throw new Error(`Block ${i} title mismatch: ${block[0]}`);

    // link lines (active and commented) in source order
    const linkLines = [];
    for (const raw of block) {
      const t = raw.trim();
      if (t.startsWith("//")) {
        const m = t.match(/^\/\/\s*(github|demo|live_demo)\s*:/);
        if (!m) throw new Error(`Unexpected comment in "${p.title}": ${t}`);
        linkLines.push({ commented: true, raw: t });
      } else {
        const m = t.match(/^(github|demo|live_demo)\s*:/);
        if (m) linkLines.push({ commented: false, key: m[1] });
      }
    }
    const activeText = linkLines.filter((l) => !l.commented).map((l) => l.key).sort();
    const activeRuntime = LINK_KEYS.filter((k) => p[k] !== undefined).sort();
    if (q(activeText) !== q(activeRuntime)) throw new Error(`Link keys mismatch in "${p.title}": ${activeText} vs ${activeRuntime}`);

    const unknownKeys = Object.keys(p).filter((k) => !["title", "image", "description", "tags", "classifications", ...LINK_KEYS].includes(k));
    if (unknownKeys.length) throw new Error(`Unknown fields in "${p.title}": ${unknownKeys}`);

    const id = toId(p.title);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw new Error(`Bad id "${id}"`);
    if (ids.has(id)) throw new Error(`Duplicate id "${id}"`);
    ids.add(id);

    const descriptions = LANGS.map((l) => {
      const other = byLang[l][i];
      if (other.title !== p.title) throw new Error(`Order mismatch for ${l} at ${i}`);
      return `    ${l}: ${q(other.description)},`;
    });

    const out = [
      `import { defineProject } from "../types";`,
      ``,
      `export default defineProject({`,
      `  id: ${q(id)},`,
      `  title: ${q(p.title)},`,
      ...(p.image !== undefined ? [`  image: ${q(p.image)},`] : []),
      `  tags: [`,
      ...p.tags.map((t) => `    ${q(t)},`),
      `  ],`,
      `  classifications: [${p.classifications.map(q).join(", ")}],`,
      ...(linkLines.length
        ? [
            `  links: {`,
            ...linkLines.map((l) => (l.commented ? `    ${l.raw}` : `    ${l.key}: ${q(p[l.key])},`)),
            `  },`,
          ]
        : []),
      `  description: {`,
      ...descriptions,
      `  },`,
      `});`,
      ``,
    ].join("\n");

    return { id, title: p.title, file: out, commented: linkLines.filter((l) => l.commented).length };
  });

  mkdirSync(join(outDir, "entries"), { recursive: true });
  for (const e of entries) writeFileSync(join(outDir, "entries", `${e.id}.ts`), e.file);

  const index = `import { DEFAULT_LANGUAGE, isLanguageCode, type LanguageCode } from "../i18n";
import type { Project, ProjectEntry } from "./types";
${entries.map((e) => `import ${toVar(e.id)} from "./entries/${e.id}";`).join("\n")}

export type { Project, ProjectEntry, ProjectLinks } from "./types";

/**
 * Display order of project cards (top = first card).
 * To add a project: create \`entries/<id>.ts\` and add it here at the desired position.
 */
export const PROJECT_ENTRIES = [
${entries.map((e) => `  ${toVar(e.id)},`).join("\n")}
] as const;

export type ProjectId = (typeof PROJECT_ENTRIES)[number]["id"];

const toProject = (entry: ProjectEntry, code: LanguageCode): Project => ({
  id: entry.id,
  title: entry.title,
  image: entry.image,
  description: entry.description[code],
  tags: [...entry.tags],
  classifications: [...entry.classifications],
  ...entry.links,
});

const projectsByLanguage = new Map<LanguageCode, Project[]>();

/** Returns language-specific projects, with English fallback for unknown codes. */
export const getProjectsByLanguage = (languageCode: string): Project[] => {
  const code = isLanguageCode(languageCode) ? languageCode : DEFAULT_LANGUAGE;
  let projects = projectsByLanguage.get(code);
  if (!projects) {
    projects = PROJECT_ENTRIES.map((entry) => toProject(entry, code));
    projectsByLanguage.set(code, projects);
  }
  return projects;
};

export const getProjectById = (id: ProjectId): ProjectEntry | undefined =>
  PROJECT_ENTRIES.find((entry) => entry.id === id);
`;
  writeFileSync(join(outDir, "index.ts"), index);

  console.log(`Generated ${entries.length} entries + index.ts`);
  console.log(`Commented link lines carried over: ${entries.reduce((n, e) => n + e.commented, 0)}`);
  for (const e of entries) console.log(`  ${e.id.padEnd(26)} <- ${e.title}`);
} finally {
  await server.close();
}
