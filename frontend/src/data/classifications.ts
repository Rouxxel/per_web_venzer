import { localize, type Localized } from "./i18n";

/**
 * Canonical three-layer classification vocabulary for portfolio projects.
 *
 * Each table is keyed by the canonical value stored in project data
 * (`classifications: [...]`) and holds that value's label in every supported
 * language, so a missing translation is a compile error.
 * Key order is the order shown in the filter dropdowns.
 *
 * Layers share no values except "AR", which appears in both Domain / Technical
 * and Industry / Theme.
 *
 * To add an option: add one row to the relevant table.
 */
const DOMAIN_TECH_LABELS = {
  "Backend":    { en: "Backend", es: "Backend", fr: "Backend", de: "Backend" },
  "Frontend":   { en: "Frontend", es: "Frontend", fr: "Frontend", de: "Frontend" },
  "Fullstack":  { en: "Fullstack", es: "Fullstack", fr: "Fullstack", de: "Fullstack" },
  "Standalone": { en: "Standalone", es: "Autónoma", fr: "Autonome", de: "Eigenständig" },
  "Mobile":     { en: "Mobile", es: "Móvil", fr: "Mobile", de: "Mobil" },
  "Desktop":    { en: "Desktop", es: "Escritorio", fr: "Bureau", de: "Desktop" },
  "Database":   { en: "Database", es: "Base de datos", fr: "Base de données", de: "Datenbank" },
  "Web":        { en: "Web", es: "Web", fr: "Web", de: "Web" },
  "MLOps":      { en: "MLOps", es: "MLOps", fr: "MLOps", de: "MLOps" },
  "MCP":        { en: "MCP", es: "MCP", fr: "MCP", de: "MCP" },
  "AI/Data":    { en: "AI/Data", es: "IA / Datos", fr: "IA / Données", de: "KI / Daten" },
  "Privacy":    { en: "Privacy", es: "Privacidad", fr: "Confidentialité", de: "Datenschutz" },
  "AR":         { en: "AR", es: "RA", fr: "RA", de: "AR" },
  "Security":   { en: "Security", es: "Seguridad", fr: "Sécurité", de: "Sicherheit" },
} as const satisfies Record<string, Localized>;

const CONTEXT_LABELS = {
  "Professional":          { en: "Professional", es: "Profesional", fr: "Profesionelle", de: "Beruflich" },
  "Personal":              { en: "Personal", es: "Personal", fr: "Personelle", de: "Persönlich" },
  "University":            { en: "University", es: "Universidad", fr: "Université", de: "Universität" },
  "Hackathon":             { en: "Hackathon", es: "Hackatón", fr: "Hackathon", de: "Hackathon" },
  "Research/Experimental": { en: "Research/Experimental", es: "Investigación/Experimental", fr: "Recherche/Expérimental", de: "Forschung/Experimentell" },
  "Humanitarian":          { en: "Humanitarian", es: "Humanitaria", fr: "Humanitaire", de: "Humanitär" },
  "Tooling":               { en: "Tooling", es: "Herramientas", fr: "Outils", de: "Werkzeuge" },
} as const satisfies Record<string, Localized>;

const INDUSTRY_THEME_LABELS = {
  "Gaming":                 { en: "Gaming", es: "Videojuegos", fr: "Jeux vidéo", de: "Gaming" },
  "Educational":            { en: "Educational", es: "Educación", fr: "Éducation", de: "Bildung" },
  "Industrial":             { en: "Industrial", es: "Industrial", fr: "Industrielle", de: "Industrial" },
  "Finance/Fintech":        { en: "Finance/Fintech", es: "Finanzas/Fintech", fr: "Finances/Fintech", de: "Finanzen/Fintech" },
  "AR":                     { en: "AR", es: "RA", fr: "RA", de: "AR" },
  "Military":               { en: "Military", es: "Militar", fr: "Militaire", de: "Militär" },
  "Disaster Relieve":       { en: "Disaster Relieve", es: "Alivio de desastres", fr: "Alleviation de catastrophe", de: "Katastrophenhilfe" },
  "Dev Tools":              { en: "Dev Tools", es: "Herramientas de desarrollo", fr: "Dev outils", de: "Entwicklertools" },
  "Government":             { en: "Government", es: "Gobierno", fr: "Gouvernement", de: "Regierung" },
  "Logistics/Supply Chain": { en: "Logistics/Supply Chain", es: "Logística/Cadena de Suministros", fr: "Logistique/Chaîne d'approvisionnement", de: "Logistik/Lieferkette" },
} as const satisfies Record<string, Localized>;

/** Filter control labels (dropdown titles and the "no filter" option). */
const FILTER_UI_LABELS = {
  en: { defaultOption: "None", domainTitle: "Domain / Technical", contextTitle: "Context / Origin", industryTitle: "Industry / Theme" },
  es: { defaultOption: "Ninguno", domainTitle: "Dominio / Técnico", contextTitle: "Contexto / Origen", industryTitle: "Industria / Temática" },
  fr: { defaultOption: "Aucun", domainTitle: "Domaine / Technique", contextTitle: "Contexte / Origine", industryTitle: "Industrie / Thématique" },
  de: { defaultOption: "Keine", domainTitle: "Domäne / Technisch", contextTitle: "Kontext / Ursprung", industryTitle: "Branche / Thema" },
} satisfies Localized<{
  defaultOption: string;
  domainTitle: string;
  contextTitle: string;
  industryTitle: string;
}>;

//-------------------------------------------------------------------------
//---------------------------------Exports---------------------------------
//-------------------------------------------------------------------------
export type DomainTechClassification = keyof typeof DOMAIN_TECH_LABELS;
export type ContextClassification = keyof typeof CONTEXT_LABELS;
export type IndustryThemeClassification = keyof typeof INDUSTRY_THEME_LABELS;

export type ProjectClassification =
  | DomainTechClassification
  | ContextClassification
  | IndustryThemeClassification;

/** Canonical values per layer, in dropdown order. */
export const DOMAIN_TECH_OPTIONS = Object.keys(DOMAIN_TECH_LABELS) as readonly DomainTechClassification[];
export const CONTEXT_OPTIONS = Object.keys(CONTEXT_LABELS) as readonly ContextClassification[];
export const INDUSTRY_THEME_OPTIONS = Object.keys(INDUSTRY_THEME_LABELS) as readonly IndustryThemeClassification[];

/** All valid classification strings (deduped; "AR" appears once). */
export const ALL_CLASSIFICATIONS: ProjectClassification[] = Array.from(
  new Set<ProjectClassification>([
    ...DOMAIN_TECH_OPTIONS,
    ...CONTEXT_OPTIONS,
    ...INDUSTRY_THEME_OPTIONS,
  ]),
);

export const NONE_FILTER_VALUE = "__none__" as const;

export type ProjectFocusFilters = {
  domain: string;
  context: string;
  industry: string;
};

const DOMAIN_TECH_SET = new Set<string>(DOMAIN_TECH_OPTIONS);
const CONTEXT_SET = new Set<string>(CONTEXT_OPTIONS);
const INDUSTRY_THEME_SET = new Set<string>(INDUSTRY_THEME_OPTIONS);

/**
 * Picks one filter per layer from a project's classifications (first match in list order).
 * e.g. Beeing → Fullstack, Professional, AR.
 */
export function pickFocusFiltersFromClassifications(
  classifications: ProjectClassification[],
): ProjectFocusFilters {
  let domain: string = NONE_FILTER_VALUE;
  let context: string = NONE_FILTER_VALUE;
  let industry: string = NONE_FILTER_VALUE;

  for (const value of classifications) {
    if (domain === NONE_FILTER_VALUE && DOMAIN_TECH_SET.has(value)) {
      domain = value;
    }
    if (context === NONE_FILTER_VALUE && CONTEXT_SET.has(value)) {
      context = value;
    }
    if (industry === NONE_FILTER_VALUE && INDUSTRY_THEME_SET.has(value)) {
      industry = value;
    }
  }

  return { domain, context, industry };
}

/** Labels of every option in a layer for one language, in canonical (dropdown) order. */
const localizeOptions = <K extends string>(
  table: Record<K, Localized>,
  options: readonly K[],
  code: string,
): readonly string[] => options.map((option) => localize(table[option], code));

/**
 * Returns localized filter labels/options while preserving canonical classification values.
 * `domainOptions[i]` is the label for `DOMAIN_TECH_OPTIONS[i]` (same for the other layers).
 */
export const getProjectFilterLocalization = (languageCode: string) => ({
  labels: localize(FILTER_UI_LABELS, languageCode),
  domainOptions: localizeOptions(DOMAIN_TECH_LABELS, DOMAIN_TECH_OPTIONS, languageCode),
  contextOptions: localizeOptions(CONTEXT_LABELS, CONTEXT_OPTIONS, languageCode),
  industryOptions: localizeOptions(INDUSTRY_THEME_LABELS, INDUSTRY_THEME_OPTIONS, languageCode),
});
