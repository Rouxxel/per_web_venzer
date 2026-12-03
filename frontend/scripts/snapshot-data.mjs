/**
 * Temporary migration safety net for the data-layer reorganization.
 *
 *   node scripts/snapshot-data.mjs          -> writes src/data/__baseline__/baseline.json
 *   node scripts/snapshot-data.mjs --check  -> compares current output against the baseline
 *
 * Modules are loaded through Vite (ssrLoadModule) so the "@/" alias and
 * extensionless imports resolve exactly as they do in the app.
 */
import { createServer } from "vite";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const baselinePath = join(root, "src", "data", "__baseline__", "baseline.json");
const LANGUAGES = ["en", "es", "fr", "de"];
/** Fields added by the migration that did not exist in the baseline. */
const IGNORED_KEYS = new Set(["id"]);

const server = await createServer({
  root,
  logLevel: "error",
  appType: "custom",
  server: { middlewareMode: true, hmr: false, ws: false },
});

/** True when "@/data/<name>" exists as a file or as a folder with an index. */
function dataModuleExists(alias) {
  const rel = alias.replace(/^@\//, "src/");
  return ["ts", "tsx"].some(
    (ext) => existsSync(join(root, `${rel}.${ext}`)) || existsSync(join(root, rel, `index.${ext}`)),
  );
}

/** Loads the first existing module path (paths change during the migration). */
async function loadFirst(candidates, exportName) {
  for (const path of candidates.filter(dataModuleExists)) {
    const mod = await server.ssrLoadModule(path);
    if (typeof mod[exportName] === "function") return mod[exportName];
  }
  throw new Error(`Could not load ${exportName} from: ${candidates.join(", ")}`);
}

/** Deep copy with sorted keys and ignored keys removed, for stable output/comparison. */
function normalize(value) {
  if (Array.isArray(value)) return value.map(normalize);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value)
        .filter((k) => !IGNORED_KEYS.has(k) && value[k] !== undefined)
        .sort()
        .map((k) => [k, normalize(value[k])]),
    );
  }
  return value;
}

/** Collects human-readable paths where two normalized values differ. */
function diff(a, b, path = "", out = []) {
  if (out.length > 50) return out;
  if (JSON.stringify(a) === JSON.stringify(b)) return out;
  if (a && b && typeof a === "object" && typeof b === "object") {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      diff(a[k], b[k], `${path}${Array.isArray(a) ? `[${k}]` : `.${k}`}`, out);
    }
    return out;
  }
  out.push(`${path || "(root)"}: ${JSON.stringify(a)?.slice(0, 80)} -> ${JSON.stringify(b)?.slice(0, 80)}`);
  return out;
}

try {
  const getProjects = await loadFirst(["@/data/projects"], "getProjectsByLanguage");
  const getExperience = await loadFirst(["@/data/experience"], "getExperienceByLanguage");
  const getFilters = await loadFirst(
    ["@/data/classifications", "@/data/projectClassifications"],
    "getProjectFilterLocalization",
  );

  const snapshot = normalize({
    languages: Object.fromEntries(
      LANGUAGES.map((code) => [
        code,
        { projects: getProjects(code), experience: getExperience(code), filters: getFilters(code) },
      ]),
    ),
  });

  if (process.argv.includes("--check")) {
    if (!existsSync(baselinePath)) throw new Error(`No baseline at ${baselinePath}`);
    const baseline = JSON.parse(readFileSync(baselinePath, "utf-8"));
    // Phase 4 renamed experience `relatedProjectTitle` (a title) to `relatedProjectId` (an id).
    // Translate the baseline through the current projects so a wrong id still shows up as a diff.
    const titleToId = new Map(getProjects("en").map((p) => [p.title, p.id]));
    for (const lang of Object.values(baseline.languages)) {
      for (const entry of lang.experience) {
        if (entry.relatedProjectTitle === undefined) continue;
        entry.relatedProjectId = titleToId.get(entry.relatedProjectTitle) ?? `UNKNOWN TITLE: ${entry.relatedProjectTitle}`;
        delete entry.relatedProjectTitle;
      }
    }
    const normalizedBaseline = normalize(baseline);
    // Intentional data changes made during the migration (each must still hold exactly).
    const INTENDED_CHANGES = [
      // Phase 5: Beeing role ended 11.2026 (decision 0.1); ES/FR/DE previously said "ongoing".
      { path: ["languages", "es", "experience", 0, "period"], from: "04.2026 — Presente", to: "04.2026 — 11.2026" },
      { path: ["languages", "fr", "experience", 0, "period"], from: "04.2026 — Présent", to: "04.2026 — 11.2026" },
      { path: ["languages", "de", "experience", 0, "period"], from: "04.2026 — Heute", to: "04.2026 — 11.2026" },
    ];
    for (const { path, from, to } of INTENDED_CHANGES) {
      const parent = path.slice(0, -1).reduce((node, key) => node?.[key], normalizedBaseline);
      const key = path[path.length - 1];
      if (parent?.[key] !== from) throw new Error(`Baseline value at ${path.join(".")} is not ${JSON.stringify(from)}`);
      parent[key] = to;
    }
    console.log(`Applied ${INTENDED_CHANGES.length} intended change(s) to the baseline before comparing.`);
    const differences = diff(normalizedBaseline, snapshot);
    if (differences.length === 0) {
      console.log("Parity OK: current data matches the baseline.");
    } else {
      console.log(`Parity FAILED: ${differences.length} difference(s):`);
      for (const line of differences) console.log("  " + line);
      process.exitCode = 1;
    }
  } else {
    mkdirSync(dirname(baselinePath), { recursive: true });
    writeFileSync(baselinePath, JSON.stringify(snapshot, null, 2) + "\n");
    const en = snapshot.languages.en;
    console.log(
      `Baseline written: ${en.projects.length} projects, ${en.experience.length} experience entries, ` +
        `${LANGUAGES.length} languages -> ${baselinePath}`,
    );
  }
} finally {
  await server.close();
}
