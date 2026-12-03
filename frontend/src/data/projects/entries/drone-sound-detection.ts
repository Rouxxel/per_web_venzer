import { defineProject } from "../types";

export default defineProject({
  id: "drone-sound-detection",
  title: "Drone sound detection Machine Learning models",
  image: "/images/drone_detection/drone.png",
  tags: [
    "Python",
    "TensorFlow",
    "Keras",
    "scikit-learn",
    "EDA",
    "ML",
    "DL",
    "CNN",
    "Audio Classifications",
    "Audio Recognition",
    "MFCC",
    "Librosa",
    "Random Forest",
    "SVM",
    "XGBoost",
    "Gradient Boosting",
    "pandas",
    "numpy",
    "matplotlib",
  ],
  classifications: ["AI/Data", "MLOps", "Hackathon", "Military", "Research/Experimental"],
  links: {
    github: "https://github.com/Rouxxel/drone_sound_profile_detection",
  },
  description: {
    en: "ML project for detecting and classifying the sound profile of a drone, a helicopter and background audio using CNN (Tiny and Robust) and traditional ML (Random Forest, SVM, XGBoost, Gradient Boosting) with MFCC features; target use case is to embedd it as a bulletproof vest add-on for omindirectional drone detection for preemptive alert to individual soldiers in the field.",
    es: "Proyecto de ML para detectar y clasificar el perfil sonoro de drones, helicópteros y audio de fondo usando CNN (Tiny y Robust) y ML tradicional (Random Forest, SVM, XGBoost, Gradient Boosting) con características MFCC; el caso de uso objetivo es integrarlo como accesorio en el chaleco antibalas para detección omnidireccional de drones y alerta preventiva para los soldados en el campo.",
    fr: "Projet ML pour détecter et classifier le profil sonore de drones, hélicoptères et sons de fond en utilisant CNN (Tiny et Robust) et ML traditionnel (Random Forest, SVM, XGBoost, Gradient Boosting) avec caractéristiques MFCC; cas d’usage cible : intégrer le système comme accessoire sur un gilet pare-balles pour détection omnidirectionnelle de drones et alertes préventives pour les soldats sur le terrain.",
    de: "ML-Projekt zur Erkennung und Klassifikation des Klangprofils von Drohnen, Hubschraubern und Hintergrundaudio mit CNN (Tiny und Robust) und klassischem ML (Random Forest, SVM, XGBoost, Gradient Boosting) sowie MFCC-Features; Ziel: Einbettung als Westen-Add-on für omnidirektionale Drohnenerkennung und präventive Feldwarnung für Soldaten.",
  },
});
