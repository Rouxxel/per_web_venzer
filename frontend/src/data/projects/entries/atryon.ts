import { defineProject } from "../types";

export default defineProject({
  id: "atryon",
  title: "Atryon Chrome Extension - Your virtual try-on",
  image: "/images/atryon_extension/logo.jpeg",
  tags: [
    "Chrome Extension",
    "Manifest V3",
    "JavaScript",
    "HTML",
    "CSS",
    "Python",
    "FastAPI",
    "Uvicorn",
    "Black Forest Labs",
    "FLUX model",
    "Virtual Try-On",
    "Multi-Image Composition (MIC)",
    "Image AI",
    "Docker",
    "SlowAPI",
    "Text-To-Image (TTI)",
    "Chrome APIs",
  ],
  classifications: ["Fullstack", "Web", "AI/Data", "Personal", "AR"],
  links: {
    github: "https://github.com/Rouxxel/atryon_chrome_extension",
    demo: "https://youtu.be/chbujM2-rrA",
  },
  description: {
    en: "Chrome extension for virtual try-on: pick a garment from the page or by drag-and-drop, add your photo and get an AI-generated try-on result. Side panel UI with content script for \"select from page\"; FastAPI backend that performs calls to the Black Forest Labs API for their FLUX model for multi-image composition (MIC), with polling and download endpoints. Extra endpoints for future projects feat Text-To-Image (TTI) and Image Edit With Mask (IDWM) generation.",
    es: "Extensión de Chrome como probador virtual: permite seleccionar una prenda desde la página o mediante arrastrar y soltar, subir una selfie y generar un resultado de prueba virtual con IA. Tiene interfaz en panel lateral con content script para 'seleccionar desde la página'; backend FastAPI que ejecuta llamados API de FLUX de Black Forest Labs para composición multi-imagen (MIC), con endpoints de sondeo y descarga. Incluye endpoints extra para futuras funciones de Text-To-Image (TTI) e Image Edit With Mask (IDWM).",
    fr: "Extension Chrome de try-on virtuel : permet de sélectionner un vêtement depuis la page ou par glisser-déposer, ajouter un selfie et obtenir un résultat IA. UI en panneau latéral avec content script pour « sélectionner depuis la page »; backend FastAPI exécutant l’API FLUX de Black Forest Labs pour composition multi-images (MIC), avec endpoints de polling et téléchargement. Endpoints supplémentaires pour futures fonctionnalités Text-To-Image (TTI) et Image Edit With Mask (IDWM).",
    de: "Chrome-Erweiterung für Virtual Try-On: Kleidungsstück von der Seite wählen oder per Drag-and-Drop, eigenes Foto hinzufügen, KI-Try-on-Ergebnis erhalten. Side-Panel-UI mit Content Script „von Seite auswählen“; FastAPI-Backend mit Black-Forest-Labs-FLUX-API für Multi-Image-Composition (MIC), Polling und Download. Zusätzliche Endpoints für Text-To-Image (TTI) und Image Edit With Mask (IDWM).",
  },
});
