import { defineProject } from "../types";

export default defineProject({
  id: "lol-coach",
  title: "Lol Coach - Rift Rewind platform for coaching",
  image: "/images/rift_rewind/logo_helmet.jpeg",
  tags: [
    "React",
    "TypeScript",
    "Vite",
    "FastAPI",
    "Gemini API",
    "Python",
    "Riot Games API",
    "Game Analytics",
    "Context-aware chatbot",
    "REST API",
    "Docker",
    "Redis",
    "AWS",
    "Render",
    "Vercel",
  ],
  classifications: ["Fullstack", "Web", "AI/Data", "Hackathon", "Gaming"],
  links: {
    github: "https://github.com/Rouxxel/rift_rewind_hckthn_frontnd",
    demo: "https://youtu.be/9y8Wq2M8i0E",
    live_demo: "https://rift-rewind-hckthn-frontnd.vercel.app",
  },
  description: {
    en: "League of Legends coaching dashboard with a React+TS frontend and FastAPI backend that interfaces with the Riot Games API for match history, champion data and performance analytics. The webapp features a selection of pages for the user to go into detail about their match history, heroes sinergy, predictions among other things, always with a floating bubble to open a chatbot assistant that contains the context of the current page they are so they can obtain more precise insights.",
    es: "Dashboard de coaching para League of Legends con frontend en React+TS y backend en FastAPI que se integra con la API de Riot Games para historial de partidas, datos de campeones y analíticas de rendimiento. La web ofrece varias páginas para profundizar en historial, sinergias y predicciones, además de una burbuja flotante para abrir un asistente conversacional con contexto de la página actual y obtener insights más precisos.",
    fr: "Tableau de bord de coaching pour League of Legends avec frontend en React+TS et backend FastAPI intégré à l’API Riot Games pour l’historique des matchs, les données des champions et les analyses de performance. Le site propose plusieurs pages pour explorer l’historique, les synergies et les prédictions, avec une bulle flottante ouvrant un assistant conversationnel contextualisé pour obtenir des insights précis.",
    de: "League-of-Legends-Coaching-Dashboard mit React+TS-Frontend und FastAPI-Backend, angebunden an die Riot-Games-API für Matchhistorie, Champion-Daten und Performance-Analysen. Die Web-App bietet mehrere Seiten für Matchhistorie, Champion-Synergien, Vorhersagen u. a., stets mit einer schwebenden Blase für einen kontextbewussten Chatbot-Assistenten zur Seite der aktuellen Seite für präzisere Insights.",
  },
});
