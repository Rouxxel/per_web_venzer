import { defineProject } from "../types";

export default defineProject({
  id: "ctas",
  title: "CTAS - Configurable Token Authentication System",
  image: "/images/ctas/CTAS_512.jpg",
  tags: [
    "Rust",
    "Cargo Workspace",
    "Authentication",
    "JWT",
    "Ed25519",
    "JWKS",
    "Refresh Tokens",
    "Session Management",
    "Middleware",
    "REST API",
    "SQLite",
    "CLI",
    "Security",
    "Cryptography",
    "Docker",
    "Docker Compose",
    "Postman",
    "Self-hosted",
    "Protocol Design",
  ],
  classifications: ["Personal", "Tooling", "Dev Tools", "Standalone", "Backend", "Privacy", "Security"],
  links: {
    //github: "https://github.com/Rouxxel/CTAS",
  },
  description: {
    en: "Standalone, self-hosted authentication service written in Rust that decouples auth from your application. Issues short-lived Ed25519-signed JWT access tokens and opaque refresh tokens with session families, so refresh-token reuse triggers full family revocation; supports logout and logout-all with optional SQLite persistence that survives restarts. API services validate tokens locally through a drop-in middleware (Layer 1 guards) using the published JWKS endpoint - no database or per-request call to the auth server. Organized as a Cargo workspace (auth-core, auth-server, auth-middleware, authd CLI, example-api), fully driven by JSON configuration files with env-var overrides, and ships with Docker Compose, Render/Railway deployment guides, a Postman collection and a normative protocol specification. Released under the CTAS License 1.0: source-available for non-commercial use with required attribution; commercial use requires a separate agreement.",
    es: "Servicio de autenticación independiente y auto-alojado escrito en Rust que desacopla la autenticación de tu aplicación. Emite tokens de acceso JWT de corta duración firmados con Ed25519 y refresh tokens opacos con familias de sesión, de modo que reutilizar un refresh token revoca toda la familia; soporta logout y logout-all con persistencia opcional en SQLite que sobrevive a reinicios. Los servicios API validan tokens localmente mediante un middleware listo para usar (guardas de Capa 1) usando el endpoint JWKS publicado - sin base de datos ni llamadas al servidor de auth por cada petición. Organizado como un workspace de Cargo (auth-core, auth-server, auth-middleware, CLI authd, example-api), configurado completamente mediante archivos JSON con overrides por variables de entorno, e incluye Docker Compose, guías de despliegue en Render/Railway, una colección de Postman y una especificación normativa del protocolo. Publicado bajo la licencia CTAS License 1.0: código fuente disponible para uso no comercial con atribución obligatoria; el uso comercial requiere un acuerdo aparte.",
    fr: "Service d'authentification autonome et auto-hébergé écrit en Rust qui découple l'authentification de votre application. Émet des jetons d'accès JWT de courte durée signés en Ed25519 et des refresh tokens opaques avec familles de session : la réutilisation d'un refresh token révoque toute la famille ; prend en charge logout et logout-all avec persistance SQLite optionnelle qui survit aux redémarrages. Les services API valident les jetons localement via un middleware prêt à l'emploi (gardes de Couche 1) grâce à l'endpoint JWKS publié - sans base de données ni appel au serveur d'auth à chaque requête. Organisé en workspace Cargo (auth-core, auth-server, auth-middleware, CLI authd, example-api), entièrement piloté par des fichiers de configuration JSON avec surcharges par variables d'environnement, et livré avec Docker Compose, des guides de déploiement Render/Railway, une collection Postman et une spécification normative du protocole. Publié sous la licence CTAS License 1.0 : code source disponible pour un usage non commercial avec attribution obligatoire ; tout usage commercial nécessite un accord séparé.",
    de: "Eigenständiger, selbst gehosteter Authentifizierungsdienst in Rust, der die Auth von der Anwendung entkoppelt. Stellt kurzlebige, Ed25519-signierte JWT-Access-Tokens und opake Refresh-Tokens mit Session-Familien aus - die Wiederverwendung eines Refresh-Tokens widerruft die gesamte Familie; Logout und Logout-all mit optionaler SQLite-Persistenz, die Neustarts übersteht. API-Dienste validieren Tokens lokal über eine Drop-in-Middleware (Layer-1-Guards) anhand des veröffentlichten JWKS-Endpunkts - keine Datenbank und kein Aufruf des Auth-Servers pro Request. Als Cargo-Workspace organisiert (auth-core, auth-server, auth-middleware, authd-CLI, example-api), vollständig über JSON-Konfigurationsdateien mit Env-Var-Overrides gesteuert; mit Docker Compose, Render/Railway-Deployment-Guides, Postman-Collection und normativer Protokollspezifikation. Veröffentlicht unter der CTAS License 1.0: Quellcode für nicht-kommerzielle Nutzung mit Pflicht zur Namensnennung verfügbar; kommerzielle Nutzung erfordert eine gesonderte Vereinbarung.",
  },
});
