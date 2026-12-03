import { defineProject } from "../types";

export default defineProject({
  id: "cogmerge",
  title: "Cogmerge - Collaboration developer tool",
  image: "/images/cogmerge/cogmerge.svg",
  tags: [
    "Python",
    "Cognee",
    "Qdrant",
    "Knowledge Graph",
    "Vector Search",
    "Agent Skills",
    "Claude Code",
    "Cursor",
    "Codex",
    "Git",
    "Slack",
    "OpenAI API",
    "Shell",
  ],
  classifications: ["AI/Data", "Backend", "Standalone", "Tooling", "Hackathon", "Dev Tools"],
  links: {
    //live_demo: "",
    //demo: "",
    github: "https://github.com/peresramirez/Cogmerge",
  },
  description: {
    en: "Cogmerge preserves the 'why' behind code decisions across a team - rejected alternatives, deliberate omissions and load-bearing constraints that vanish when an agent conversation closes. Unlike Git, which indexes what exists, it indexes reasoning by code surface (path:symbol) via Cognee and Qdrant. SEAL captures intent from finished branches through agent subagents; CHECK retrieves matching records before merges and blocks contradictions with the original author's rationale. Zero-dependency Python stdlib install into any repo, works with Claude Code, Cursor and Codex via agent skills and AGENTS.md - no CLI daemon, no MCP server. Optional Slack slash command for querying team memory without leaving chat.",
    es: "Cogmerge preserva el 'por qué' detrás de las decisiones de código en un equipo - alternativas rechazadas, omisiones deliberadas y restricciones críticas que desaparecen cuando se cierra una conversación con el agente. A diferencia de Git, que indexa lo que existe, indexa el razonamiento por superficie de código (ruta:símbolo) vía Cognee y Qdrant. SEAL captura la intención de ramas terminadas mediante subagentes; CHECK recupera registros coincidentes antes de los merges y bloquea contradicciones con el razonamiento original del autor. Instalación con Python stdlib sin dependencias en cualquier repo, compatible con Claude Code, Cursor y Codex mediante agent skills y AGENTS.md - sin daemon CLI ni servidor MCP. Comando slash opcional en Slack para consultar la memoria del equipo sin salir del chat.",
    fr: "Cogmerge préserve le « pourquoi » des décisions de code au sein d'une équipe - alternatives rejetées, omissions délibérées et contraintes critiques qui disparaissent quand une conversation agent se ferme. Contrairement à Git, qui indexe ce qui existe, il indexe le raisonnement par surface de code (chemin:symbole) via Cognee et Qdrant. SEAL capture l'intention des branches terminées via des sous-agents ; CHECK récupère les enregistrements correspondants avant les merges et bloque les contradictions avec le raisonnement original de l'auteur. Installation Python stdlib sans dépendances dans n'importe quel repo, compatible avec Claude Code, Cursor et Codex via agent skills et AGENTS.md - pas de daemon CLI ni de serveur MCP. Commande slash Slack optionnelle pour interroger la mémoire d'équipe sans quitter le chat.",
    de: "Cogmerge bewahrt das „Warum“ hinter Code-Entscheidungen im Team - abgelehnte Alternativen, bewusste Auslassungen und tragende Constraints, die beim Schließen einer Agenten-Konversation verloren gehen. Anders als Git indexiert es Begründungen nach Code-Oberfläche (Pfad:Symbol) via Cognee und Qdrant. SEAL erfasst Intent aus fertigen Branches; CHECK holt passende Einträge vor Merges und blockiert Widersprüche. Stdlib-Python-Installation ohne Abhängigkeiten, Claude Code, Cursor und Codex via Agent Skills und AGENTS.md - kein CLI-Daemon, kein MCP-Server. Optionaler Slack-Slash-Befehl.",
  },
});
