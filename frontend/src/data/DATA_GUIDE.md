# Portfolio Data Guide

Reference for adding or editing content in `frontend/src/data/`.
Everything is plain TypeScript: save the file and the dev server picks it up.

Every entity owns its translations. A project or experience entry is **one file** that contains its fields and its text in every supported language, so there is nothing to keep in sync across files.

---

## Files at a glance

```text
src/data/
├── i18n.ts                  # Supported languages, Localized<T> type, "Present" label
├── classifications.ts       # Filter options for the Projects section (with labels per language)
├── skills.ts                # Skills section (not translated)
├── projects/
│   ├── index.ts             # Display order of project cards
│   ├── types.ts             # Project shape
│   └── entries/<id>.ts      # One file per project
├── experience/
│   ├── index.ts             # Timeline order
│   ├── types.ts             # Experience shape
│   └── entries/<id>.ts      # One file per timeline entry
└── data.test.ts             # Integrity checks (run with npm test)
```

Components only use the public helpers (`getProjectsByLanguage`, `getExperienceByLanguage`, `getProjectFilterLocalization`), so adding content never requires component changes.

---

## 1. Adding a project

### Step 1: Add the image

Place it in `frontend/public/images/<project-folder>/` and reference it as `"/images/<project-folder>/<file>"`. The leading `/` is required.

### Step 2: Create `projects/entries/<id>.ts`

The `id` is a stable kebab-case name (e.g. `quisby-rhinestone`). The **filename must be the id**. Copy this template, or an existing entry:

```ts
import { defineProject } from "../types";

export default defineProject({
  id: "my-project",
  title: "My Project - Short tagline",
  image: "/images/my_project/logo.png",
  tags: [
    "React",
    "TypeScript",
  ],
  classifications: ["Fullstack", "Web", "Personal"],
  links: {
    github: "https://github.com/you/repo",
    demo: "https://youtu.be/...",
    live_demo: "https://my-project.vercel.app",
    //github: "https://...",   // commented-out links are fine
  },
  description: {
    en: "One or two sentences describing what the project does, the tech used and your role.",
    es: "...",
    fr: "...",
    de: "...",
  },
});
```

Fields:

| Field | Required | Notes |
|---|---|---|
| `id` | yes | Kebab-case, unique, equal to the filename. Used for card anchors (`#project-card-<id>`) and experience links. |
| `title` | yes | Shown as-is in every language. Can be renamed freely; nothing depends on it. |
| `image` | no | Path under `public/`, starting with `/`. |
| `tags` | yes | Tech/tool chips. Not translated. |
| `classifications` | yes | Values from `classifications.ts`. Needs at least one **Domain / Technical** and one **Context / Origin** value; Industry / Theme is optional. |
| `links` | no | `github`, `demo` (rendered as "Showcase"), `live_demo` (rendered as "Live demo"). Any subset, including none. Without any link the card shows a "Not Available" badge. |
| `description` | yes | All supported languages are required. |

A `demo` link to YouTube (`youtu.be/...` or `youtube.com/watch?v=...`) also enables the "Watch video" toggle in the expanded project view.

### Step 3: Register it in `projects/index.ts`

Add an import and put it in `PROJECT_ENTRIES` at the position where the card should appear (top = first card):

```ts
import myProject from "./entries/my-project";

export const PROJECT_ENTRIES = [
  siemens,
  // ...
  myProject,
  portfolioWebsite,
] as const;
```

Forgetting this step fails `npm test` ("files in entries/ not listed in index.ts").

### Reordering or removing a project

- Reorder: move its line in `PROJECT_ENTRIES`.
- Remove: delete its line and import, then delete the entry file. If an experience entry links to it, the compiler points at that `relatedProjectId`.

---

## 2. Adding an experience or education entry

### Step 1: Create `experience/entries/<id>.ts`

```ts
import { defineExperience } from "../types";

export default defineExperience({
  id: "acme",
  type: "work",                                   // "work" | "education"
  period: { start: "08.2026", end: "12.2026" },   // MM.YYYY; omit `end` while ongoing
  link: "https://acme.example.com",               // optional
  relatedProjectId: "my-project",                 // optional: shows a "Go to project" link
  company: "Acme Corp",                           // string, or { en, es, fr, de } if it differs per language
  title: {
    en: "Senior Frontend Developer",
    es: "Desarrollador Frontend Senior",
    fr: "Développeur Frontend Senior",
    de: "Senior-Frontend-Entwickler",
  },
  location: {
    en: "Berlin, Germany",
    es: "Berlín, Alemania",
    fr: "Berlin, Allemagne",
    de: "Berlin, Deutschland",
  },
  description: {
    en: "...",
    es: "...",
    fr: "...",
    de: "...",
  },
});
```

- **Ongoing roles:** omit `period.end`. The period is shown as "Present" / "Presente" / "Présent" / "Heute" per language (from `PRESENT_LABEL` in `i18n.ts`). When the role ends, add `end` once and every language updates.
- **`relatedProjectId`** must be an existing project id. A typo is a compile error.

### Step 2: Register it in `experience/index.ts`

Add the import and put it in `EXPERIENCE_ENTRIES` (top = first entry in the timeline). As with projects, forgetting this fails `npm test`.

---

## 3. Adding or changing a filter classification

**File:** `classifications.ts`

There are three layers, each a table keyed by the canonical value used in project `classifications`:

| Table | Dropdown label |
|---|---|
| `DOMAIN_TECH_LABELS` | Domain / Technical |
| `CONTEXT_LABELS` | Context / Origin |
| `INDUSTRY_THEME_LABELS` | Industry / Theme |

**Add an option:** add one row to the relevant table. Row order is dropdown order.

```ts
"Embedded": { en: "Embedded", es: "Embebido", fr: "Embarqué", de: "Eingebettet" },
```

That is the only change needed: the new value is immediately valid in project `classifications`, and a missing translation is a compile error.

**Fix a translation:** edit the label in its row. Only that label changes.

**Rename a canonical value** (the row key): rename the key, then run `npx tsc --noEmit -p tsconfig.app.json`. The compiler lists every project that still uses the old value.

The filter titles and the "None" option are in `FILTER_UI_LABELS` in the same file.

---

## 4. Adding a skill

**File:** `skills.ts`

Skills are grouped into named sections. Each section renders as a labelled group of chips.

```ts
export const skillSections: SkillSection[] = [
  {
    section: "frameworks",   // internal key, maps to a translation label
    skills: [
      "React",
      "Vite",
      // add your new skill here as a plain string
      "Next.js",
    ],
  },
  // ...
];
```

1. Find the section that fits (e.g. `"languages"`, `"frameworks"`, `"ai"`, `"providers"`).
2. Append the skill string to its `skills` array.
3. To add a new section, append `{ section: "mysection", skills: [...] }` to `skillSections`, then add the matching translation key to every language file under `frontend/src/languages/` (in the `skills_section` block).

**Skills are not translated**: the strings are displayed as-is in every language.

---

## 5. Adding a language

1. Add the code to `SUPPORTED_LANGUAGES` in `i18n.ts`.
2. Add the UI language JSON to `frontend/src/languages/` and register it in `language_invoker.ts` (see the guide comment at the bottom of that file).
3. Run `npx tsc --noEmit -p tsconfig.app.json`. The compiler lists every place that needs the new language:
   - `PRESENT_LABEL` in `i18n.ts`
   - every row and `FILTER_UI_LABELS` in `classifications.ts`
   - `description` in every project entry
   - `title`, `location`, `description` (and a localized `company`) in every experience entry
   - the language registry in `language_invoker.ts`

There are no per-language arrays or `if` chains to extend.

---

## 6. Checks

Run these from `frontend/` before committing:

```bash
npx tsc --noEmit -p tsconfig.app.json   # types: missing translations, invalid classifications, bad project ids
npm test                                # data integrity (src/data/data.test.ts)
```

`npm test` also runs in CI. The data tests fail, naming the entry, when:

- an entry file is not registered in its `index.ts` (or is registered without a file), or its `id` differs from its filename
- a project id or title is duplicated, or an id is not kebab-case
- any description, experience title, location or company is empty in some language (catches `""` placeholders)
- a project has no tags, a blank tag or a duplicate tag
- an image path does not start with `/` or the file does not exist in `public/`
- a link is not a valid `https://` URL
- a project lacks a Domain / Technical or Context / Origin classification, or repeats one
- an experience period is not `MM.YYYY` or ends before it starts
- a `relatedProjectId` points to a project that does not exist

---

## Quick checklist

### New project
- [ ] Image in `frontend/public/images/<folder>/`
- [ ] `projects/entries/<id>.ts` with all four descriptions (filename = id)
- [ ] Import + position in `PROJECT_ENTRIES` (`projects/index.ts`)
- [ ] `npm test` passes

### New experience entry
- [ ] `experience/entries/<id>.ts` (omit `period.end` if ongoing)
- [ ] Import + position in `EXPERIENCE_ENTRIES` (`experience/index.ts`)
- [ ] `npm test` passes

### New classification option
- [ ] One row in the relevant table in `classifications.ts`

### New skill
- [ ] String added to the right `skills` array in `skills.ts`
