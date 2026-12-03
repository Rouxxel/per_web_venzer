import { defineProject } from "../types";

export default defineProject({
  id: "quisby-rhinestone",
  title: "Quisby-Rhinestone - Beware of random QR codes",
  image: "/images/quisby_rhinestone/logo.jpg",
  tags: [
    "Flutter",
    "Dart",
    "Android",
    "iOS",
    "Riverpod",
    "SQLite",
    "Python",
    "FastAPI",
    "Redis",
    "Sandboxing",
    "Chromium",
    "Squid Proxy",
    "Docker",
    "QR Codes",
    "Mobile Security",
    "Privacy",
    "REST API",
  ],
  classifications: ["Mobile", "Security", "Backend", "Privacy", "Personal", "Tooling"],
  links: {
    github: "https://github.com/Rouxxel/quisby_rhinestone",
  },
  description: {
    en: "Privacy-first QR scanner that never trusts what it reads: nothing is opened, joined, called, paid or installed automatically - every external action requires explicit user confirmation, and payment codes can only ever be copied, never launched. The Flutter app (Android/iOS) decodes and classifies codes entirely on-device (web links, Wi-Fi, contacts, locations, calendar events, payment requests) and runs offline link heuristics (raw IPs, look-alike characters, shorteners, unusual ports), redacting Wi-Fi passwords and token-like parameters until the user reveals them. Web links can optionally be analyzed in a disposable remote Chromium sandbox - only the URL ever leaves the phone - behind a FastAPI control plane with TTL-bound ephemeral Redis state and a Squid egress proxy, returning a screenshot and an evidence-backed risk report that never claims a link is 'safe'. Local-first throughout: no accounts, no cloud scan history, SQLite archive excluded from OS backups, user-controlled retention and RFC 4180 CSV export with formula-injection protection. Licensed under Apache 2.0.",
    es: "Escáner de QR privacy-first que nunca confía en lo que lee: nada se abre, une, llama, paga o instala automáticamente - cada acción externa requiere confirmación explícita del usuario, y los códigos de pago solo pueden copiarse, nunca lanzarse. La app Flutter (Android/iOS) decodifica y clasifica los códigos completamente en el dispositivo (enlaces web, Wi-Fi, contactos, ubicaciones, eventos de calendario, solicitudes de pago) y ejecuta heurísticas de enlaces offline (IPs crudas, caracteres look-alike, acortadores, puertos inusuales), ocultando contraseñas Wi-Fi y parámetros tipo token hasta que el usuario los revela. Los enlaces web pueden analizarse opcionalmente en un sandbox remoto desechable de Chromium - solo la URL sale del teléfono - tras un control plane FastAPI con estado efímero de Redis limitado por TTL y un proxy de egress Squid, devolviendo una captura de pantalla y un informe de riesgo respaldado por evidencia que nunca afirma que un enlace es 'seguro'. Local-first en todo: sin cuentas, sin historial en la nube, archivo SQLite excluido de los backups del sistema operativo, retención controlada por el usuario y exportación CSV RFC 4180 con protección contra inyección de fórmulas. Licenciado bajo Apache 2.0.",
    fr: "Scanner de QR privacy-first qui ne fait jamais confiance à ce qu'il lit : rien n'est ouvert, rejoint, appelé, payé ou installé automatiquement - chaque action externe nécessite une confirmation explicite de l'utilisateur, et les codes de paiement ne peuvent être que copiés, jamais lancés. L'application Flutter (Android/iOS) décode et classifie les codes entièrement sur l'appareil (liens web, Wi-Fi, contacts, lieux, événements de calendrier, demandes de paiement) et exécute des heuristiques de liens hors ligne (IP brutes, caractères look-alike, raccourcisseurs, ports inhabituels), en masquant les mots de passe Wi-Fi et les paramètres de type token jusqu'à ce que l'utilisateur les révèle. Les liens web peuvent être analysés en option dans un sandbox Chromium distant jetable - seule l'URL quitte le téléphone - derrière un control plane FastAPI avec état éphémère Redis limité par TTL et un proxy de sortie Squid, retournant une capture d'écran et un rapport de risque étayé qui ne prétend jamais qu'un lien est « sûr ». Local-first partout : pas de comptes, pas d'historique cloud, archive SQLite exclue des sauvegardes du système, rétention contrôlée par l'utilisateur et export CSV RFC 4180 avec protection contre l'injection de formules. Sous licence Apache 2.0.",
    de: "Privacy-first-QR-Scanner, der nie vertraut, was er liest: Nichts wird automatisch geöffnet, beigetreten, angerufen, bezahlt oder installiert - jede externe Aktion erfordert eine explizite Nutzerbestätigung, und Zahlungscodes können nur kopiert, nie gestartet werden. Die Flutter-App (Android/iOS) dekodiert und klassifiziert Codes vollständig auf dem Gerät (Web-Links, WLAN, Kontakte, Orte, Kalendertermine, Zahlungsanfragen) und führt Offline-Link-Heuristiken aus (rohe IPs, Look-alike-Zeichen, Shortener, ungewöhnliche Ports), wobei WLAN-Passwörter und tokenartige Parameter verborgen bleiben, bis der Nutzer sie enthüllt. Web-Links können optional in einer wegwerfbaren Remote-Chromium-Sandbox analysiert werden - nur die URL verlässt das Telefon - hinter einer FastAPI-Control-Plane mit TTL-begrenztem flüchtigem Redis-State und einem Squid-Egress-Proxy; zurück kommen ein Screenshot und ein evidenzgestützter Risikobericht, der nie behauptet, ein Link sei 'sicher'. Durchgängig local-first: keine Konten, keine Cloud-Historie, SQLite-Archiv von OS-Backups ausgeschlossen, nutzerkontrollierte Aufbewahrung und RFC-4180-CSV-Export mit Formel-Injection-Schutz. Lizenziert unter Apache 2.0.",
  },
});
