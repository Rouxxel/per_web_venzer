import { defineProject } from "../types";

export default defineProject({
  id: "monitor-bar",
  title: "Monitor bar - Your resource device monitoring tool",
  image: "/images/mb/Monitor_b_logo_256.jpg",
  tags: [
    "C#",
    ".NET",
    "WPF",
    "MVVM",
    "Dependency Injection",
    "Win32",
    "Windows Desktop",
    "System monitoring",
    "Performance counters",
    "xUnit",
    "GitHub Actions",
    "Tray app",
  ],
  classifications: ["Personal", "Tooling", "Dev Tools", "Standalone", "Desktop"],
  links: {
    //github: "https://github.com/Rouxxel/MB_native",
  },
  description: {
    en: "Cross-platform monitor-bar monorepo (Windows shipping first): lightweight MonitorBar desktop app in WPF/.NET 10 with MVVM and dependency injection across App, Core, UI, Platform, and Infrastructure layers. A dockable edge bar and tray UI poll CPU, memory, GPU/VRAM, disk, network, and battery via Win32 APIs and performance counters (no third-party sensors in v1), reserving screen space with the appbar API. Settings cover themes (including custom colors), multi-monitor placement, overlay opacity, start with Windows, and diagnostics; 98 automated tests and GitHub Actions CI on windows-latest. Linux and iOS ports are planned.",
    es: "Monorepo de barra de monitorización multiplataforma (Windows primero): app de escritorio MonitorBar ligera en WPF/.NET 10 con MVVM e inyección de dependencias en capas App, Core, UI, Platform e Infrastructure. Barra acoplable a los bordes y bandeja del sistema que consulta CPU, memoria, GPU/VRAM, disco, red y batería con APIs Win32 y contadores de rendimiento (sin sensores de terceros en v1), reservando espacio con la API appbar. Ajustes de temas (colores personalizados), varios monitores, opacidad, inicio con Windows y diagnósticos; 98 tests automatizados y CI en GitHub Actions (windows-latest). Puertos Linux e iOS planificados.",
    fr: "Monorepo de barre de monitoring multiplateforme (Windows en premier) : application bureau MonitorBar légère en WPF/.NET 10 avec MVVM et injection de dépendances (App, Core, UI, Platform, Infrastructure). Barre ancrable sur les bords et icône de zone de notification pour CPU, mémoire, GPU/VRAM, disque, réseau et batterie via Win32 et compteurs de performance (pas de capteurs tiers en v1), réservation d’écran via l’API appbar. Réglages : thèmes, couleurs personnalisées, multi-écrans, opacité, démarrage avec Windows, diagnostics ; 98 tests automatisés et CI GitHub Actions (windows-latest). Ports Linux et iOS prévus.",
    de: "Cross-Platform-Monitor-Bar-Monorepo (Windows zuerst): leichte MonitorBar-Desktop-App in WPF/.NET 10 mit MVVM und Dependency Injection über App-, Core-, UI-, Platform- und Infrastructure-Schichten. Andockbare Rand-Leiste und Tray-UI für CPU, Speicher, GPU/VRAM, Disk, Netzwerk und Akku per Win32 und Performance Counters (keine Drittanbieter-Sensoren in v1), Bildschirmreservierung via AppBar-API. Einstellungen für Themes, eigene Farben, Multi-Monitor, Overlay-Deckkraft, Autostart und Diagnose; 98 automatisierte Tests und GitHub-Actions-CI auf windows-latest. Linux- und iOS-Ports geplant.",
  },
});
