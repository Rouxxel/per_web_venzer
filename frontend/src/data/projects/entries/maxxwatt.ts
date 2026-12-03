import { defineProject } from "../types";

export default defineProject({
  id: "maxxwatt",
  title: "MaxxWatt - Energy Management Platform",
  image: "/images/maxxwatt/lightning.png",
  tags: [
    "Python",
    "React",
    "TypeScript",
    "Vite",
    "shadcn-ui",
    "Tailwind CSS",
    "Live monitoring system",
    "Pandas",
    "Numpy",
    "Matplotlib",
    "Scikit-Learn",
    "SSE",
    "BESS",
    "Energy Management",
    "Anomaly Detection",
    "EDA",
    "Draw.io",
    "Software Architecture",
  ],
  classifications: ["Fullstack", "Web", "AI/Data", "Hackathon", "Industrial"],
  links: {
    github: "https://github.com/Rouxxel/maxxwatt_hackathon",
    demo: "https://www.youtube.com/watch?v=sgxkg72gOhw",
  },
  description: {
    en: "Berlin Energy Hackathon 2025 submission: BESS monitoring and management platform with real-time analytics, anomaly detection and energy forecasting for Li-Ion Batteries used in Solar Panel systems for energy storage and management. System architecture and component design were modeled in Draw.io. FastAPI backend with SSE streaming and React dashboard (Vite, shadcn-ui, Tailwind).",
    es: "Proyecto presentado en Berlin Energy Hackathon 2025: plataforma de monitoreo y gestión BESS con analíticas en tiempo real, detección de anomalías y pronóstico energético para baterias Li-Ion usadas en sistemas de Paneles Solares para manejo y almacenamiento de energía. La arquitectura del sistema y diseño de componentes se modelaron en Draw.io. Backend FastAPI con streaming SSE y dashboard en React (Vite, shadcn-ui, Tailwind).",
    fr: "Projet présenté au Berlin Energy Hackathon 2025 : plateforme de monitoring et gestion BESS avec analytics temps réel, détection d’anomalies et prévisions énergétiques pour batteries Li-Ion utilisées dans des systèmes de panneaux solaires. Architecture système et design des composants modélisés sur Draw.io. Backend FastAPI avec streaming SSE et dashboard React (Vite, shadcn-ui, Tailwind).",
    de: "Einreichung für den Berlin Energy Hackathon 2025: BESS-Monitoring- und Managementplattform mit Echtzeit-Analysen, Anomalieerkennung und Energieprognose für Li-Ion-Batterien in Solar-Speichersystemen. Systemarchitektur und Komponentendesign in Draw.io. FastAPI-Backend mit SSE-Streaming und React-Dashboard (Vite, shadcn-ui, Tailwind).",
  },
});
