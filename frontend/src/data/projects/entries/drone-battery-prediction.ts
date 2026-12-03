import { defineProject } from "../types";

export default defineProject({
  id: "drone-battery-prediction",
  title: "Drone battery performance prediction system",
  image: "/images/drone_battery_prfmnce/drone_battery.png",
  tags: [
    "Python",
    "PyTorch",
    "LSTM",
    "scikit-learn",
    "TensorFlow",
    "EDA",
    "ML",
    "Deep Learning",
    "Time-Series",
    "Physics Simulation",
    "Hybrid Model",
    "Feature Engineering",
    "Performance Prediction",
    "Hypothesis",
    "Property-Based Testing",
    "pandas",
    "numpy",
    "matplotlib",
    "SciPy",
  ],
  classifications: ["AI/Data", "MLOps", "Hackathon", "Research/Experimental", "Industrial", "Military"],
  links: {
    github: "https://github.com/Rouxxel/drone_battery_performance_prediction",
  },
  description: {
    en: "Hybrid physics + ML system for predicting and optimizing drone battery performance in cold environments. A 4-layer architecture: a feature engineering pipeline extracts 22 time-series features (thermal, electrical, motion) from raw telemetry; a PyTorch LSTM network forecasts next-step voltage and battery temperature using a sliding window; an Equivalent Circuit Model + lumped thermal simulator provides a physics baseline that the ML layer corrects residually; and a rule-based controller triggers current limiting and thermodynamic preheating based on predictions. Verified with a Hypothesis property-based test suite covering physics, model states, data transforms and controller boundaries.",
    es: "Sistema híbrido de física + ML para predecir y optimizar el rendimiento de baterías de drones en entornos fríos. Arquitectura de 4 capas: un pipeline de ingeniería de características extrae 22 features de series temporales (térmicas, eléctricas, de movimiento) de la telemetría bruta; una red LSTM en PyTorch predice el voltaje y la temperatura de la batería en el siguiente paso usando una ventana deslizante; un Modelo de Circuito Equivalente + simulador térmico proporciona una línea base física que la capa ML corrige de forma residual; y un controlador basado en reglas activa la limitación de corriente y el precalentamiento termodinámico según las predicciones. Verificado con una suite de tests de propiedades con Hypothesis que cubre física, estados del modelo, transformaciones de datos y límites del controlador.",
    fr: "Système hybride physique + ML pour prédire et optimiser les performances des batteries de drones dans des environnements froids. Architecture en 4 couches : un pipeline d’ingénierie des caractéristiques extrait 22 features de séries temporelles (thermiques, électriques, de mouvement) depuis la télémétrie brute ; un réseau LSTM PyTorch prédit la tension et la température de la batterie à l’étape suivante via une fenêtre glissante ; un Modèle de Circuit Équivalent + simulateur thermique fournit une baseline physique que la couche ML corrige de façon résiduelle ; et un contrôleur à base de règles déclenche la limitation de courant et le préchauffage thermodynamique selon les prédictions. Vérifié avec une suite de tests de propriétés Hypothesis couvrant la physique, les états du modèle, les transformations de données et les limites du contrôleur.",
    de: "Hybrides Physik- + ML-System zur Vorhersage und Optimierung von Drohnenbatterien in Kälte. Vier Schichten: Feature-Engineering mit 22 Zeitreihen-Features aus Telemetrie; PyTorch-LSTM für nächsten Spannungs- und Temperatur-Schritt; Equivalent-Circuit-Modell + thermischer Simulator als Physik-Baseline mit residueller ML-Korrektur; regelbasierter Controller für Strombegrenzung und Vorheizen. Verifiziert mit Hypothesis Property-Based Tests.",
  },
});
