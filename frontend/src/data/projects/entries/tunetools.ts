import { defineProject } from "../types";

export default defineProject({
  id: "tunetools",
  title: "TuneTools - Personalized music for your day",
  image: "/images/tune_tools/logo-disk.jpeg",
  tags: [
    "React",
    "TypeScript",
    "Kiro",
    "FastAPI",
    "REST API",
    "Gemini API",
    "Python",
    "Supabase",
    "YuE",
    "RunPod",
    "LLM",
    "Generative AI",
    "Docker",
    "Vercel",
    "Railway",
    "Google Auth",
  ],
  classifications: ["Fullstack", "Web", "Database", "AI/Data", "Hackathon"],
  links: {
    github: "https://github.com/peres84/TuneTools",
    demo: "https://youtu.be/93G2gHTA_DU",
  },
  description: {
    en: "Pipeline that turns daily context (news, weather, calendar) into personalized songs: an LLM generates music specs and lyrics, the YuE model synthesizes audio on RunPod and Gemini API creates album artwork to end up with a song for the user. Frontend is deployed on Vercel, Backed on Railway and it is connected to a Supabase database for user authentication, data collection and output (audio and artwork) preservation.",
    es: "Pipeline que convierte contexto diario (noticias, clima, calendario) en canciones personalizadas: un LLM genera especificaciones y letras, el modelo YuE sintetiza audio en RunPod y la API de Gemini crea el arte del álbum para entregar una canción al usuario. El frontend está desplegado en Vercel, el backend en Railway, conectado a Supabase para autenticación y almacenamiento de audios/arte generados.",
    fr: "Pipeline transformant le contexte quotidien (actualités, météo, calendrier) en chansons personnalisées : un LLM génère les spécifications et les paroles, le modèle YuE synthétise l’audio sur RunPod, et l’API Gemini crée la pochette de l’album pour livrer la chanson à l’utilisateur. Le frontend est déployé sur Vercel, le backend sur Railway, connecté à Supabase pour l’authentification et le stockage des fichiers audio et images générés.",
    de: "Pipeline, die Tageskontext (Nachrichten, Wetter, Kalender) in personalisierte Songs verwandelt: ein LLM erzeugt Musikspezifikationen und Lyrics, das YuE-Modell synthetisiert Audio auf RunPod und die Gemini-API erstellt Albumcover. Frontend auf Vercel, Backend auf Railway, verbunden mit Supabase für Authentifizierung, Datenerfassung und Speicherung von Audio und Artwork.",
  },
});
