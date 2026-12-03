import { defineProject } from "../types";

export default defineProject({
  id: "ffao",
  title: "FFAO - Fluid Flow Around an Object ML models",
  image: "/images/FFAO/around_object.png",
  tags: [
    "Python",
    "PyTorch",
    "CFD",
    "Fluid dynamics",
    "Hydra",
    "Zarr",
    "HDF5",
    "CNN",
    "ConvLSTM",
    "FNO",
    "MLOps",
    "Zenodo",
    "Navier-Stokes",
    "Physics-informed ML",
    "pytest",
    "GitHub Actions",
  ],
  classifications: ["AI/Data", "MLOps", "Personal", "Research/Experimental"],
  links: {
    github: "https://github.com/Rouxxel/FFAO_ML_project",
  },
  description: {
    en: "Research codebase for 2D incompressible flow around a cylinder: a reproducible pipeline from staged CFD datasets (Zenodo Re ≈ 100 and optional LBM generation) through Zarr/HDF5 import, CFD validation figures, and ML predictors that treat velocity, pressure, and vorticity as physical fields-not generic images. Hydra-driven Stage 1 runs import → validation → baseline eval → CNN training with optional ConvLSTM rollout and FNO experiments via `main.py` and the `ffaoml` package (FlowDataset, physics helpers, checkpoints, metrics). Dual-licensed: source code and documentation under Apache License 2.0; datasets, model checkpoints, figures and other research artifacts under CC BY 4.0 - attribution required in both cases.",
    es: "Repositorio de investigación para flujo 2D incompresible alrededor de un cilindro: pipeline reproducible desde conjuntos de datos CFD por etapas (Zenodo Re ≈ 100 y generación LBM opcional) pasando por importación Zarr/HDF5, figuras de validación CFD y predictores ML que tratan velocidad, presión y vorticidad como campos físicos, no como imágenes genéricas. La Etapa 1 con Hydra ejecuta importación → validación → evaluación baseline → entrenamiento CNN, con ConvLSTM opcional para rollout y experimentos FNO vía `main.py` y el paquete `ffaoml` (FlowDataset, utilidades de física, checkpoints y métricas). Doble licencia: código fuente y documentación bajo Apache License 2.0; datasets, checkpoints de modelos, figuras y demás artefactos de investigación bajo CC BY 4.0 - atribución obligatoria en ambos casos.",
    fr: "Codebase de recherche pour l’écoulement 2D incompressible autour d’un cylindre : pipeline reproductible depuis des jeux de données CFD par étapes (Zenodo Re ≈ 100 et génération LBM optionnelle), import Zarr/HDF5, figures de validation CFD et prédicteurs ML qui traitent vitesse, pression et vorticité comme champs physiques plutôt que comme images génériques. L’étape 1 pilotée par Hydra enchaîne import → validation → évaluation de référence → entraînement CNN, avec ConvLSTM optionnel pour le rollout et expériences FNO via `main.py` et le package `ffaoml` (FlowDataset, aides physique, checkpoints, métriques). Double licence : code source et documentation sous Apache License 2.0 ; jeux de données, checkpoints de modèles, figures et autres artefacts de recherche sous CC BY 4.0 - attribution obligatoire dans les deux cas.",
    de: "Forschungs-Codebase für 2D-inkompressible Strömung um einen Zylinder: reproduzierbare Pipeline von gestaffelten CFD-Datensätzen (Zenodo Re ≈ 100, optional LBM-Generierung) über Zarr/HDF5-Import und CFD-Validierungsplots bis zu ML-Modellen, die Geschwindigkeit, Druck und Wirbelstärke als physikalische Felder behandeln - nicht als generische Bilder. Hydra-gesteuerte Stufe 1: Import → Validierung → Baseline-Eval → CNN-Training, optional ConvLSTM-Rollout und FNO-Experimente über `main.py` und das Paket `ffaoml` (FlowDataset, Physik-Helfer, Checkpoints, Metriken). Doppelt lizenziert: Quellcode und Dokumentation unter Apache License 2.0; Datensätze, Modell-Checkpoints, Abbildungen und weitere Forschungsartefakte unter CC BY 4.0 - in beiden Fällen mit Pflicht zur Namensnennung.",
  },
});
