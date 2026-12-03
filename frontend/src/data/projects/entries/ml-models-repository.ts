import { defineProject } from "../types";

export default defineProject({
  id: "ml-models-repository",
  title: "Machine Learning Models repository",
  image: "/images/ml_various/ml_various.png",
  tags: [
    "Python",
    "scikit-learn",
    "pandas",
    "numpy",
    "EDA",
    "ML",
    "Clustering",
    "Decision Tree",
    "Logistic Regression",
    "KNN",
    "Random Forest",
    "SVM",
    "K-Means",
    "Hierarchical Clustering",
    "Linear Regression",
    "matplotlib",
    "seaborn",
  ],
  classifications: ["AI/Data", "MLOps", "University", "Research/Experimental"],
  links: {
    github: "https://github.com/Rouxxel/ai_general",
  },
  description: {
    en: "Compilation of ML projects: classifications (Iris, breast cancer, Titanic, diabetes with Decision Tree, Logistic Regression, KNN, Random Forest, SVM), regression (company profit) clustering (customer segmentation with K-Means and Hierarchical), using Python notebooks, scikist/-learn and other related libraries.",
    es: "Recopilación de proyectos de ML: clasificaciones (Iris, cáncer de mama, Titanic, diabetes con Decision Tree, Logistic Regression, KNN, Random Forest y SVM), regresión (beneficio empresarial) y clustering (segmentación de clientes con K-Means y Hierarchical), usando notebooks en Python, scikit-learn y otras librerías relacionadas.",
    fr: "Portfolio de projets ML : classifications (Iris, cancer du sein, Titanic, diabète avec Decision Tree, Logistic Regression, KNN, Random Forest, SVM), régressions (profits d’entreprise) et clustering (segmentation clients avec K-Means et Hierarchical), utilisant des notebooks Python, scikit-learn et autres librairies associées.",
    de: "Sammlung von ML-Projekten: Klassifikationen (Iris, Brustkrebs, Titanic, Diabetes mit Decision Tree, Logistic Regression, KNN, Random Forest, SVM), Regression (Unternehmensgewinn), Clustering (Kundensegmentierung mit K-Means und Hierarchical), mit Python-Notebooks, scikit-learn und weiteren Bibliotheken.",
  },
});
