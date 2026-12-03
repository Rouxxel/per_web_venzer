import { defineProject } from "../types";

export default defineProject({
  id: "simple-chat",
  title: "Simple Chat - AI-powered chatbot app",
  image: "/images/simple_chat/ic_launcher.jpeg",
  tags: [
    "Flutter",
    "Dart",
    "Python",
    "FastAPI",
    "Supabase",
    "PostgreSQL",
    "Generative AI",
    "Gemini API",
    "REST API",
    "JWT",
    "Render",
    "Docker",
    "Android Studio",
  ],
  classifications: ["Fullstack", "Mobile", "Database", "AI/Data", "Personal"],
  links: {
    github: "https://github.com/Rouxxel/simple-chat",
  },
  description: {
    en: "AI-powered chatbot app built with a Flutter mobile client and Python-based FastAPI backend deployed on Render, using Gemini 2.5 Flash API and Supabase for user authentication, persistent chat history and user preferences and log in. The app is designed to be a way for users to converse with an AI chatbot with a personality of their choosing and maintain somewhat lasting conversation with it, although context and longterm memory remains a problem.",
    es: "Aplicación de chatbot que implementa una API de IA y fue construida con cliente móvil Flutter y backend FastAPI en Python desplegado en Render, usando la API Gemini 2.5 Flash y Supabase para autenticación, historial persistente y preferencias de usuario. La app está diseñada para conversar con un chatbot con personalidad configurable y mantener conversaciones más duraderas, aunque el contexto y la memoria a largo plazo siguen siendo un reto.",
    fr: "Application de chatbot alimentée par une API IA, construite avec un client mobile Flutter et un backend FastAPI en Python déployé sur Render, utilisant l’API Gemini 2.5 Flash et Supabase pour l’authentification, l’historique persistant et les préférences utilisateur. L’application permet de converser avec un chatbot à personnalité configurable et de maintenir des conversations relativement longues, bien que le contexte et la mémoire à long terme restent un défi.",
    de: "KI-gestützte Chatbot-App mit Flutter-Mobile-Client und in Python geschriebenem FastAPI-Backend auf Render, unter Nutzung der Gemini-2.5-Flash-API und Supabase für Authentifizierung, persistenten Chatverlauf und Benutzereinstellungen. Die App ermöglicht Gespräche mit einem Chatbot in wählbarer Persönlichkeit und relativ längere Unterhaltungen; Kontext und Langzeitgedächtnis bleiben jedoch eine Herausforderung.",
  },
});
