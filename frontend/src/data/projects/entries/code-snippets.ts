import { defineProject } from "../types";

export default defineProject({
  id: "code-snippets",
  title: "Reusable code snippets in-repository",
  image: "/images/python-various/web_programming_background.jpg",
  tags: [
    "Python",
    "C#",
    "Java",
    "Typescript",
    "React",
    "Tailwind CSS",
    "Nginx",
    "Linux",
    "Docker",
    "API integration",
    "Chrome extensions",
    "UI components",
    "Backend templates",
  ],
  classifications: ["Backend", "Tooling", "Personal", "Dev Tools"],
  links: {
    github: "https://github.com/Rouxxel/python-various",
  },
  description: {
    en: "Originally a python-only repository with a handful of terminal games written on scripts; nowadays I use it to store any kind of code snippet from any language that I have used that could be reused in future projects. There are utils, terminal games, games with UI, examples of API calls, UI components and even full deployable backend templates (RESTful, GraphQL and WebSocket). It is in constant growth because with each project I always end up extracting something that might be useful in the future",
    es: "Originalmente un repositorio de Python con algunos juegos en terminal en scripts; Hoy en día lo uso para almacenar cualquier tipo de snippet de código de cualquier lenguaje que haya usado y que podría ser reutilizado en futuros proyectos. Hay utils, juegos de terminal, juegos con UI, ejemplos de llamadas a APIs, componentes de UI e incluso plantillas de backend completas y desplegables (RESTful, GraphQL y WebSocket). Está en constante crecimiento porque con cada proyecto siempre termino extrayendo algo que podría ser útil en el futuro.",
    fr: "À l’origine un repo de code Python avec quelques jeux de terminal écrits dans des scripts; Aujourd’hui je l’utilise pour stocker tout type de snippet de code de n’importe quel langage que j’ai utilisé et qui pourrait être réutilisé dans de futurs projets. Il contient des utils, des jeux de terminal, des jeux avec UI, des exemples d’appels API, des composants UI et même des templates backend complets et déployables (RESTful, GraphQL et WebSocket). Il est en constante évolution car à chaque projet j’y extrais toujours quelque chose qui pourrait être utile à l’avenir.",
    de: "Ursprünglich ein Python-only-Repo mit einigen Terminalspielen in Skripten; heute speichere ich darin wiederverwendbare Code-Snippets aus beliebigen Sprachen: Utils, Terminalspiele, Spiele mit UI, API-Beispiele, UI-Komponenten und vollständige deploybare Backend-Templates (RESTful, GraphQL, WebSocket). Ständig im Wachstum, da ich aus jedem Projekt etwas Extrahierbares mitnehme.",
  },
});
