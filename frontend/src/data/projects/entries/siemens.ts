import { defineProject } from "../types";

export default defineProject({
  id: "siemens",
  title: "Siemens - High-Frequency Real Time Monitoring System",
  image: "/images/siemens/siemens_logo.png",
  tags: [
    "Python",
    "Backend",
    "Real-time",
    "Pandas",
    "NumPy",
    "EDA",
    "Matplotlib",
    "SciPy",
    "Multithreading",
    "Message Broker",
    "Docker",
    "Git",
    "CI/CD",
    "Industrial",
  ],
  classifications: ["Backend", "Professional", "Industrial", "Standalone", "Research/Experimental"],
  description: {
    en: "This is a joint project between RWTH Aachen university, Weiss spindletechnologies and Siemens; I architected, developed, tested and deployed a production-grade, multi-threaded real-time high-frequency monitoring backend system. The Python-based system ingests high-volume sensor data via a message broker (MQTT), monitors and analyzes machine runtime behavior and exports CSV outputs and Pandas/Matplotlib visualizations for further analysis. Source code and demos are not public (Siemens proprietary).",
    es: "Este es un proyecto conjunto entre la universidad RWTH Aachen, Weiss spindletechnologies y Siemens. Yo arquitecté, desarrollé, probé y desplegué un backend de monitoreo en tiempo real y alta frecuencia, multihilo y de nivel productivo para un proyecto conjunto con RWTH Aachen y Weiss Spindletechnologies. El sistema en Python admite grandes volúmenes de datos de sensores mediante un message broker, monitorea y analiza el comportamiento de la máquinas, exporta resultados en CSV y gráficos\tcon Pandas/Matplotlib para análisis post-test. El código fuente y demos no son públicos (propiedad de Siemens).",
    fr: "Ce un projet conjoint entre RWTH Aachen université, Weiss Spindletechnologies et Siemens. J’ai architecturé, développé, testé et déployé un backend de surveillance a temps réel et haute fréquence, multithread et de niveau production. Le système Python ingère de grands volumes de données de capteurs via un message broker, surveille et analyse le comportement des machines, et exporte des résultats en CSV et graphiques avec Pandas/Matplotlib pour analyse post-test. Le code source et les démonstrations sont pas publics (propriété de Siemens).",
    de: "Gemeinsames Projekt der RWTH Aachen, Weiss Spindletechnologies und Siemens: Ich habe ein produktionsreifes, multithreaded Backend-System für Echtzeit-Monitoring mit hoher Frequenz konzipiert, entwickelt, getestet und bereitgestellt. Das Python-System verarbeitet große Mengen an Sensordaten über einen Message Broker (MQTT), überwacht und analysiert das Laufzeitverhalten von Maschinen und exportiert CSV-Ausgaben sowie Pandas/Matplotlib-Visualisierungen für weitere Analysen. Quellcode und Demos sind nicht öffentlich (Siemens-Eigentum).",
  },
});
