import { DEFAULT_LANGUAGE, isLanguageCode, type LanguageCode } from "../i18n";
import type { Project, ProjectEntry } from "./types";
import siemens from "./entries/siemens";
import langdrill from "./entries/langdrill";
import beeing from "./entries/beeing";
import simpleChat from "./entries/simple-chat";
import envrad from "./entries/envrad";
import lolCoach from "./entries/lol-coach";
import tunetools from "./entries/tunetools";
import fintechCheckai from "./entries/fintech-checkai";
import bachelorThesis from "./entries/bachelor-thesis";
import emotionDetection from "./entries/emotion-detection";
import droneSoundDetection from "./entries/drone-sound-detection";
import ffao from "./entries/ffao";
import mlModelsRepository from "./entries/ml-models-repository";
import codeSnippets from "./entries/code-snippets";
import helpvenz from "./entries/helpvenz";
import maxxwatt from "./entries/maxxwatt";
import maxergy from "./entries/maxergy";
import nothingness from "./entries/nothingness";
import pongilike from "./entries/pongilike";
import atryon from "./entries/atryon";
import prodWatch from "./entries/prod-watch";
import corpuscan from "./entries/corpuscan";
import companionSonion from "./entries/companion-sonion";
import ctas from "./entries/ctas";
import monitorBar from "./entries/monitor-bar";
import cogmerge from "./entries/cogmerge";
import droneBatteryPrediction from "./entries/drone-battery-prediction";
import rantingChant from "./entries/ranting-chant";
import veritasPpavi from "./entries/veritas-ppavi";
import f1PenaltyPredictor from "./entries/f1-penalty-predictor";
import dreamguard from "./entries/dreamguard";
import worthjob from "./entries/worthjob";
import quisbyRhinestone from "./entries/quisby-rhinestone";
import repilot from "./entries/repilot";
import pocketdesk from "./entries/pocketdesk";
import asf from "./entries/asf";
import katalog from "./entries/katalog";
import portfolioWebsite from "./entries/portfolio-website";

export type { Project, ProjectEntry, ProjectLinks } from "./types";

/**
 * Display order of project cards (top = first card).
 * To add a project: create `entries/<id>.ts` and add it here at the desired position.
 */
export const PROJECT_ENTRIES = [
  siemens,
  langdrill,
  beeing,
  simpleChat,
  envrad,
  lolCoach,
  tunetools,
  fintechCheckai,
  bachelorThesis,
  emotionDetection,
  droneSoundDetection,
  ffao,
  mlModelsRepository,
  codeSnippets,
  helpvenz,
  maxxwatt,
  maxergy,
  nothingness,
  pongilike,
  atryon,
  prodWatch,
  corpuscan,
  companionSonion,
  ctas,
  monitorBar,
  cogmerge,
  droneBatteryPrediction,
  rantingChant,
  veritasPpavi,
  f1PenaltyPredictor,
  dreamguard,
  worthjob,
  quisbyRhinestone,
  repilot,
  pocketdesk,
  asf,
  katalog,
  portfolioWebsite,
] as const;

export type ProjectId = (typeof PROJECT_ENTRIES)[number]["id"];

const toProject = (entry: (typeof PROJECT_ENTRIES)[number], code: LanguageCode): Project => ({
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
