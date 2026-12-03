import { defineProject } from "../types";

export default defineProject({
  id: "worthjob",
  title: "WorthJob - Know if a job is worth your time",
  image: "/images/worthjob/icon-128.png",
  tags: [
    "Python",
    "FastAPI",
    "Chrome Extension",
    "Manifest V3",
    "Vanilla JS",
    "Gemini API",
    "Tavily",
    "Supabase",
    "PostgreSQL",
    "SQLAlchemy",
    "Alembic",
    "LLM",
    "Scoring Engine",
    "JWT",
    "SSRF Protection",
    "Privacy",
    "REST API",
    "Docker",
  ],
  classifications: ["Fullstack", "Web", "AI/Data", "Hackathon", "Database", "MCP", "Security"],
  links: {
    github: "https://github.com/Rouxxel/WorthJob",
    demo: "https://youtu.be/prbQk0heqas",
  },
  description: {
    en: "Personal AI career filter that answers three questions about any job ad - Can I trust it? Am I a good fit? Is it right for me? - and delivers one clear recommendation. Built as a Chrome extension (Manifest V3 side panel) talking over HTTPS+JWT to a FastAPI backend with Supabase PostgreSQL; AI keys and database credentials never leave the backend. Investigates job advertisements with SSRF-guarded fetching, JSON-LD/text extraction and pasted-description fallback, normalizes them with Gemini and researches employers independently with Tavily, storing evidence with source links. The Trust Engine scores scam risk, ghost-job risk and employer transparency; Candidate Fit and Personal Alignment engines score each job against the user's reviewed CV profile (uploaded privately, redacted before AI processing) and preferences, with unverified requirements shown explicitly. A recommendation engine combines them (40/35/25) behind a trust safety gate into one of five labels with explainability, evidence links and next steps.",
    es: "Filtro personal de carrera con IA que responde tres preguntas sobre cualquier oferta de trabajo - ¿Puedo confiar en ella? ¿Encajo bien? ¿Es adecuada para mí? - y ofrece una recomendación clara. Construido como extensión de Chrome (panel lateral Manifest V3) que habla por HTTPS+JWT con un backend FastAPI y Supabase PostgreSQL; las claves de IA y las credenciales de base de datos nunca salen del backend. Investiga anuncios de empleo con fetching protegido contra SSRF, extracción JSON-LD/texto y fallback de descripción pegada, los normaliza con Gemini e investiga empleadores de forma independiente con Tavily, almacenando evidencia con enlaces a las fuentes. El Trust Engine puntúa el riesgo de estafa, el riesgo de ghost-job y la transparencia del empleador; los motores Candidate Fit y Personal Alignment puntúan cada oferta contra el perfil de CV revisado del usuario (subido de forma privada, anonimizado antes del procesamiento con IA) y sus preferencias, mostrando los requisitos no verificados explícitamente. Un motor de recomendación los combina (40/35/25) tras una puerta de seguridad de confianza en una de cinco etiquetas con explicabilidad, enlaces de evidencia y próximos pasos.",
    fr: "Filtre de carrière IA personnel qui répond à trois questions sur toute offre d'emploi - Puis-je lui faire confiance ? Suis-je un bon profil ? Est-ce fait pour moi ? - et fournit une recommandation claire. Construit comme une extension Chrome (panneau latéral Manifest V3) communiquant en HTTPS+JWT avec un backend FastAPI et Supabase PostgreSQL ; les clés IA et les identifiants de base de données ne quittent jamais le backend. Il examine les annonces avec du fetching protégé contre les SSRF, extraction JSON-LD/texte et repli sur description collée, les normalise avec Gemini et recherche les employeurs indépendamment avec Tavily, en stockant les preuves avec leurs liens sources. Le Trust Engine score le risque d'arnaque, le risque d'offre fantôme et la transparence de l'employeur ; les moteurs Candidate Fit et Personal Alignment évaluent chaque offre par rapport au profil de CV vérifié de l'utilisateur (téléversé en privé, anonymisé avant tout traitement IA) et à ses préférences, en affichant explicitement les exigences non vérifiées. Un moteur de recommandation les combine (40/35/25) derrière une barrière de confiance en l'un de cinq labels avec explicabilité, liens de preuves et prochaines étapes.",
    de: "Persönlicher KI-Karriere-Filter, der zu jeder Stellenanzeige drei Fragen beantwortet - Kann ich ihr vertrauen? Passe ich gut? Ist sie richtig für mich? - und eine klare Empfehlung liefert. Gebaut als Chrome-Erweiterung (Manifest-V3-Sidepanel), die über HTTPS+JWT mit einem FastAPI-Backend und Supabase PostgreSQL kommuniziert; KI-Schlüssel und Datenbank-Zugangsdaten verlassen das Backend nie. Untersucht Stellenanzeigen mit SSRF-geschütztem Fetching, JSON-LD-/Textextraktion und Fallback auf eingefügte Beschreibungen, normalisiert sie mit Gemini und recherchiert Arbeitgeber unabhängig mit Tavily, wobei Evidenz mit Quellenlinks gespeichert wird. Die Trust Engine bewertet Betrugsrisiko, Ghost-Job-Risiko und Arbeitgebertransparenz; die Engines Candidate Fit und Personal Alignment bewerten jede Stelle gegen das geprüfte CV-Profil des Nutzers (privat hochgeladen, vor der KI-Verarbeitung redigiert) und die Präferenzen, mit explizit angezeigten unverifizierten Anforderungen. Eine Empfehlungs-Engine kombiniert sie (40/35/25) hinter einem Trust-Safety-Gate zu einem von fünf Labels mit Erklärbarkeit, Evidenzlinks und nächsten Schritten.",
  },
});
