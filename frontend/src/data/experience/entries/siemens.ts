import { defineExperience } from "../types";

export default defineExperience({
  id: "siemens",
  type: "work",
  period: { start: "11.2024", end: "04.2025" },
  link: "https://www.siemens.com/",
  relatedProjectId: "siemens",
  company: "Siemens AG",
  title: {
    en: "Backend developer for real-time monitoring systems",
    es: "Desarrollador backend para sistemas de monitoreo en tiempo real",
    fr: "Développeur backend pour système de surveillance en temps réel",
    de: "Backend-Entwickler für Echtzeit-Überwachungssysteme",
  },
  location: {
    en: "Munich, Germany",
    es: "Múnich, Alemania",
    fr: "Munich, Allemagne",
    de: "München, Deutschland",
  },
  description: {
    en: "Built a Python-based backend for processing high-frequency real-time sensor data using Pandas, NumPy, SciPy and Matplotlib for numerical analysis and visualization. Applied multithreading, logging and OOP principles to enhance performance, reliability, debugging, code maintainability and overall system reliability. Developed reusable and modular backend components following clean code and object-oriented design principles. Used Docker to containerize applications and ensure consistent deployment and development environments. Used Git/GitHub for version control and development workflows, including branch-based development and CI/CD pipelines. Designed system architecture and technical diagrams in Draw.io for data flows, system components and interactions. Contributed to technical documentation and system design discussions, translating engineering requirements into implementable software components. Zeugnis available on request.",
    es: "Construí un backend en Python para procesar datos de sensores en tiempo real y alta frecuencia usando Pandas, NumPy, SciPy y Matplotlib para análisis numérico y visualización. Apliqué multithreading, logging y POO para mejorar rendimiento, fiabilidad, depuración, mantenibilidad del código y fiabilidad del sistema. Desarrollé componentes backend reutilizables y modulares siguiendo clean code y diseño orientado a objetos. Usé Docker para containerizar aplicaciones y entornos de despliegue y desarrollo consistentes. Usé Git/GitHub para control de versiones y flujos por ramas, incluyendo pipelines CI/CD. Diseñé arquitectura del sistema y diagramas técnicos en Draw.io para flujos de datos, componentes e interacciones. Contribuí a documentación técnica y discusiones de diseño, traduciendo requisitos de ingeniería en componentes de software implementables. Zeugnis disponible bajo solicitud.",
    fr: "Construction d’un backend Python pour traiter des données capteurs temps réel haute fréquence avec Pandas, NumPy, SciPy et Matplotlib (analyse et visualisation). Multithreading, logging et POO pour performance, fiabilité, débogage et maintenabilité. Composants backend modulaires et réutilisables (clean code, POO). Docker pour environnements de déploiement et de développement cohérents. Git/GitHub, branches et pipelines CI/CD. Architecture et diagrammes techniques sur Draw.io (flux de données, composants, interactions). Documentation technique et conception, traduction des besoins ingénierie en composants implémentables. Zeugnis disponible sur demande.",
    de: "Python-Backend zur Verarbeitung hochfrequenter Echtzeit-Sensordaten mit Pandas, NumPy, SciPy und Matplotlib für numerische Analyse und Visualisierung. Multithreading, Logging und OOP für Performance, Zuverlässigkeit, Debugging, Wartbarkeit und Systemstabilität. Wiederverwendbare, modulare Backend-Komponenten nach Clean Code und objektorientiertem Design. Docker für konsistente Deployment- und Entwicklungsumgebungen. Git/GitHub mit Branch-Workflows und CI/CD-Pipelines. Systemarchitektur und technische Diagramme in Draw.io für Datenflüsse, Komponenten und Interaktionen. Technische Dokumentation und Systemdesign, Übersetzung von Engineering-Anforderungen in implementierbare Software. Zeugnis auf Anfrage erhältlich.",
  },
});
