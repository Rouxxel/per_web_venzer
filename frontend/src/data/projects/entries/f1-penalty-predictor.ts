import { defineProject } from "../types";

export default defineProject({
  id: "f1-penalty-predictor",
  title: "F1 penalty predictor - Anticipate stewards",
  image: "/images/f1_penalty_predictor/f1_predictor_512.jpg",
  tags: [
    "Python",
    "XGBoost",
    "scikit-learn",
    "pandas",
    "Parquet",
    "FastF1",
    "Machine Learning",
    "Classification",
    "Feature Engineering",
    "pytest",
    "PDF Parsing",
    "Data Pipeline",
    "Formula 1",
  ],
  classifications: ["Personal", "AI/Data", "MLOps", "Research/Experimental", "Educational"],
  links: {
    //live_demo: "",
    //demo: "",
    github: "https://github.com/Rouxxel/f1_penalty_predictor",
  },
  description: {
    en: "Research pipeline for analyzing Formula 1 stewarding decisions through two complementary lenses: a supervised XGBoost model (V1/V2) that learns how FIA stewards actually assign penalty severity and a deterministic normative rules engine encoding one documented interpretation of racing regulations. A dataset pipeline ingests FIA decision PDFs (2019 + 2025), enriches incidents with Ergast and FastF1 telemetry and produces labeled driver-rows for 3-class prediction (no penalty / minor / major). V1 reaches validation macro-F1 0.402 (train 2019, val 2025); the normative engine generates deviation reports where real stewarding diverges from the rule-based baseline (52.6% agreement overall, 79.8% excluding manual-review rows). Includes ablation studies, leakage-safe feature specs and pytest-backed ML tooling; seasons 2020–2024 and held-out test splits remain on the roadmap.",
    es: "Pipeline de investigación para analizar decisiones de los comisarios de Fórmula 1 desde dos enfoques complementarios: un modelo supervisado XGBoost (V1/V2) que aprende cómo los comisarios de la FIA asignan realmente la severidad de las penalizaciones, y un motor de reglas normativas determinista que codifica una interpretación documentada del reglamento. Un pipeline de dataset ingiere PDFs de decisiones de la FIA (2019 + 2025), enriquece incidentes con telemetría de Ergast y FastF1, y produce filas por piloto etiquetadas para predicción de 3 clases (sin penalización / menor / mayor). V1 alcanza macro-F1 de validación 0.402 (entrenamiento 2019, validación 2025); el motor normativo genera informes de desviación donde el arbitraje real diverge de la línea base basada en reglas (52.6% de acuerdo global, 79.8% excluyendo filas de revisión manual). Incluye estudios de ablación, especificaciones de features sin fuga de datos y herramientas ML con pytest; las temporadas 2020–2024 y splits de test reservados siguen en el roadmap.",
    fr: "Pipeline de recherche pour analyser les décisions des commissaires de Formule 1 sous deux angles complémentaires : un modèle supervisé XGBoost (V1/V2) qui apprend comment les stewards de la FIA attribuent réellement la sévérité des pénalités, et un moteur de règles normatives déterministe codifiant une interprétation documentée du règlement. Un pipeline de dataset ingère les PDF de décisions FIA (2019 + 2025), enrichit les incidents avec la télémétrie Ergast et FastF1, et produit des lignes par pilote étiquetées pour une prédiction à 3 classes (aucune pénalité / mineure / majeure). V1 atteint un macro-F1 de validation de 0.402 (entraînement 2019, validation 2025) ; le moteur normatif génère des rapports d'écart là où l'arbitrage réel diverge de la baseline basée sur les règles (52.6 % d'accord global, 79.8 % hors lignes en révision manuelle). Comprend des ablations, des spécifications de features sans fuite de données et des outils ML couverts par pytest; saisons 2020–2024 et splits de test retenus restent sur la feuille de route.",
    de: "Forschungspipeline zur Analyse von Formel-1-Steward-Entscheidungen: supervisiertes XGBoost-Modell (V1/V2), das FIA-Strafschwere lernt, plus deterministischer normativer Regelengine. Dataset-Pipeline aus FIA-PDFs (2019 + 2025), angereichert mit Ergast- und FastF1-Telemetrie, 3-Klassen-Vorhersage (keine Strafe / minor / major). V1: Validierungs-Macro-F1 0,402 (Train 2019, Val 2025); Abweichungsberichte zur Regel-Baseline (52,6 % Übereinstimmung gesamt, 79,8 % ohne Manual-Review). Ablations, leakage-sichere Features, pytest; Saisons 2020–2024 und Test-Splits auf der Roadmap.",
  },
});
