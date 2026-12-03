import { defineProject } from "../types";

export default defineProject({
  id: "maxergy",
  title: "MAXergy app - Your green planer helper",
  image: "/images/maxergy/logo_bckgrnd_512.jpg",
  tags: [
    "Python",
    "FastAPI",
    "React",
    "TypeScript",
    "Vite",
    "TanStack Start/Router/Query",
    "Zustand",
    "Tailwind CSS",
    "shadcn-ui",
    "Gemini API",
    "Pandas",
    "Matplotlib",
    "BDEW",
    "Price Forecasting",
    "Docker",
    "Energy Management/Planning",
    "Solar PV",
  ],
  classifications: ["Fullstack", "Web", "Mobile", "AI/Data", "Hackathon", "Research/Experimental"],
  links: {
    github: "https://github.com/Rouxxel/MAXergy",
    demo: "https://youtu.be/33z1vDMA3CQ",
  },
  description: {
    en: "AI-powered home energy upgrade planner for households. Features a mobile-first TanStack Start frontend and a FastAPI backend with Gemini API integration for personalized advice. Powered by a production-grade residential energy modeling pipeline that simulates BDEW H0 load profiles, degree-day heating, PV sizing and annuity financing across 6 upgrade scenarios. Highlights rigorous research where four price forecasting models (Constant, Trend, ETS, SARIMA) were backtested against Destatis indices (2019–2025)",
    es: "Planificador de mejoras energéticas del hogar con IA para hogares. Cuenta con un frontend móvil en TanStack Start y un backend en FastAPI con integración de la API Gemini para asesoramiento personalizado. Impulsado por un pipeline de modelado de energía residencial de nivel de producción que simula perfiles de carga BDEW H0, calefacción por grados-día, dimensionamiento fotovoltaico y financiamiento de anualidades en 6 escenarios de mejora. Destaca una investigación rigurosa en la que se evaluaron cuatro modelos de previsión de precios (Constante, Tendencia, ETS, SARIMA) frente a los índices de precios de Destatis (2019-2025).",
    fr: "Planificateur de rénovation énergétique résidentielle alimenté par l'IA pour les ménages. Comprend un frontend mobile sous TanStack Start et un backend FastAPI intégré à l'API Gemini pour des conseils personnalisés. Propulsé par un pipeline de modélisation énergétique résidentielle de niveau production qui simule les profils de charge BDEW H0, le chauffage par degrés-jours, le dimensionnement photovoltaïque et le financement par annuités à travers 6 scénarios d'évolution. Met en valeur une recherche rigoureuse où quatre modèles de prévision des prix (Constant, Tendance, ETS, SARIMA) ont été testés par rapport aux indices de Destatis (2019-2025).",
    de: "KI-gestützter Planer für energetische Hausmodernisierung. Mobile-first TanStack-Start-Frontend und FastAPI-Backend mit Gemini-API für personalisierte Beratung. Produktionsnahe Pipeline für Wohnenergiemodellierung: BDEW-H0-Lastprofile, Gradtags-Heizung, PV-Dimensionierung und Annuitätenfinanzierung über 6 Upgrade-Szenarien. Vier Preisprognosemodelle (Constant, Trend, ETS, SARIMA) gegen Destatis-Indizes (2019–2025) backgetestet.",
  },
});
