import { defineProject } from "../types";

export default defineProject({
  id: "bachelor-thesis",
  title: "Bachelor Thesis (Machine Learning)",
  image: "/images/thesis/graduation.png",
  tags: [
    "Python",
    "scikit-learn",
    "pandas",
    "numpy",
    "ML",
    "Classifications",
    "Decision Tree",
    "Logistic Regression",
    "Random Forest",
    "SVM",
    "SMOTE",
    "EDA",
    "matplotlib",
    "seaborn",
    "Data science",
  ],
  classifications: ["AI/Data", "Research/Experimental", "MLOps", "University", "Personal"],
  links: {
    github: "https://github.com/Rouxxel/thesis-bachelor",
  },
  description: {
    en: "Comparative study of ML classification models for early diabetes detection on BRFSS 2015 health indicators: modular Python pipeline with Decision Tree, Logistic Regression, Random Forest and SVM, plus EDA, SMOTE resampling, JSON config and centralized logging and results.",
    es: "Estudio comparativo de modelos de clasificación de ML para detección temprana de diabetes en indicadores de salud BRFSS 2015: pipeline modular en Python con Decision Tree, Logistic Regression, Random Forest y SVM, además de EDA, remuestreo SMOTE, configuración JSON y logging centralizado de resultados.",
    fr: "Étude comparative de modèles de classification ML pour la détection précoce du diabète sur les indicateurs de santé BRFSS 2015 : pipeline Python modulaire avec Decision Tree, Logistic Regression, Random Forest et SVM, plus EDA, suréchantillonnage SMOTE, configuration JSON et journalisation centralisée des résultats.",
    de: "Vergleichsstudie von ML-Klassifikationsmodellen zur frühen Diabeteserkennung an BRFSS-2015-Gesundheitsindikatoren: modulare Python-Pipeline mit Decision Tree, Logistic Regression, Random Forest und SVM, plus EDA, SMOTE-Resampling, JSON-Konfiguration und zentralisiertem Logging der Ergebnisse.",
  },
});
