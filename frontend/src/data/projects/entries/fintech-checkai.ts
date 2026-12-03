import { defineProject } from "../types";

export default defineProject({
  id: "fintech-checkai",
  title: "Fintech CheckAI - Financial Fact checker",
  image: "/images/fintech_checkai/opt_logo.jpg",
  tags: [
    "React",
    "TypeScript",
    "Vite",
    "FastAPI",
    "Python",
    "OpenAI API",
    "LangChain",
    "Tower.dev",
    "Apache Iceberg",
    "RunPod",
    "Generative AI",
    "REST API",
    "Tailwind CSS",
    "shadcn/ui",
    "Docker",
    "ImageKit",
    "yt-dlp",
  ],
  classifications: ["Fullstack", "Web", "Finance/Fintech", "AI/Data", "Hackathon"],
  links: {
    github: "https://github.com/peresramirez/FintechCheckAI",
  },
  description: {
    en: "Fact-checking platform that verifies claims made in YouTube videos against official company quarterly reports with immutable versioned storage. Built with React+TS frontend and FastAPI backend, it uses Tower.dev + Apache Iceberg for document storage, RunPod for OCR/audio transcription and LangChain + OpenAI for AI-powered analysis with credibility scoring and follow-up chat capabilities.",
    es: "Plataforma de verificación de hechos que verifica las afirmaciones realizadas en videos de YouTube contra informes trimestrales oficiales de empresas con almacenamiento versionado inmutable. Construida con frontend React+TS y backend FastAPI, utiliza Tower.dev + Apache Iceberg para almacenamiento de documentos, RunPod para OCR/transcripción de audio, y LangChain + OpenAI para análisis potenciado por IA con puntuación de credibilidad y capacidades de chat de seguimiento.",
    fr: "Plateforme de vérification des faits qui vérifie les affirmations faites dans les vidéos YouTube par rapport aux rapports trimestriels officiels des entreprises avec un stockage versionné immuable. Construite avec un frontend React+TS et un backend FastAPI, elle utilise Tower.dev + Apache Iceberg pour le stockage de documents, RunPod pour l'OCR/transcription audio, et LangChain + OpenAI pour l'analyse alimentée par l'IA avec notation de crédibilité et capacités de chat de suivi.",
    de: "Faktenprüfungsplattform, die Behauptungen in YouTube-Videos gegen offizielle Unternehmensquartalsberichte mit unveränderlichem versioniertem Speicher prüft. React+TS-Frontend und FastAPI-Backend; Tower.dev + Apache Iceberg für Dokumentenspeicher, RunPod für OCR/Audio-Transkription sowie LangChain + OpenAI für KI-Analyse mit Glaubwürdigkeitsbewertung und Follow-up-Chat.",
  },
});
