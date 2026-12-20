import { defineProject } from "../types";

export default defineProject({
  id: "asf",
  title: "Acoustic Spot Finder - Microphone usage",
  image: "/images/asf/asf_badge.jpg",
  tags: [
    "Flutter",
    "Dart",
    "Kotlin",
    "Android",
    "Riverpod",
    "go_router",
    "Drift",
    "SQLite",
    "flutter_map",
    "OpenStreetMap",
    "GPS",
    "Audio Processing",
    "FFT",
    "ARCore",
    "three.js",
    "Offline-first",
    "Privacy",
  ],
  classifications: ["Mobile", "Personal", "Standalone", "Tooling", ],
  links: {
    github: "https://github.com/Rouxxel/ASF",
    //demo: "https://youtu.be/chbujM2-rrA",
  },
  description: {
    en: "Offline-first Android app built with Flutter and Dart for finding and revisiting places by how they sound. ASF passively logs calibrated microphone levels with GPS during walks (raw audio is never stored), turns them into a personal OpenStreetMap heatmap and lets the user pin quiet or lively spots with tags, notes and photos. It includes a car-radio-style walk receiver with live visualization and microphone calibration, map filters, local storage management with CSV/zip export, and optional ARCore “Spot Bubble” scans viewable in an embedded three.js viewer. All data remains on-device in Drift/SQLite, with no accounts, backend, analytics or uploads; Android foreground-service support and ARCore capture are implemented in Kotlin. v1 is feature-complete, with ARCore scanning still requiring verification on compatible hardware.",
    es: "Aplicación Android offline-first construida con Flutter y Dart para encontrar y revisitar lugares según cómo suenan. ASF registra pasivamente niveles calibrados del micrófono junto con GPS durante los recorridos a pie (el audio en bruto nunca se almacena), los convierte en un mapa de calor personal sobre OpenStreetMap y permite marcar lugares tranquilos o animados con etiquetas, notas y fotos. Incluye una pantalla de registro con estética de autorradio, visualización en vivo y calibración del micrófono, filtros de mapa, gestión de almacenamiento local con exportación CSV/zip y escaneos “Spot Bubble” opcionales con ARCore que pueden verse en un visor three.js integrado. Todos los datos permanecen en el dispositivo en Drift/SQLite, sin cuentas, backend, analítica ni envío de datos; el servicio en primer plano de Android y la captura ARCore están implementados en Kotlin. La v1 está completa en funciones, aunque el escaneo ARCore aún debe verificarse en hardware compatible.",
    fr: "Application Android offline-first construite avec Flutter et Dart pour trouver et revisiter des lieux selon leur ambiance sonore. ASF enregistre passivement des niveaux sonores calibrés provenant du microphone avec le GPS pendant les marches (l'audio brut n'est jamais stocké), les transforme en heatmap personnelle sur OpenStreetMap et permet de marquer des lieux calmes ou animés avec tags, notes et photos. Elle comprend un écran de marche au style autoradio avec visualisation en direct et calibration du micro, des filtres cartographiques, une gestion locale du stockage avec export CSV/zip, ainsi que des scans « Spot Bubble » optionnels en ARCore, consultables dans une visionneuse three.js intégrée. Toutes les données restent sur l'appareil dans Drift/SQLite, sans compte, backend, analytique ni envoi ; le service Android de premier plan et la capture ARCore sont implémentés en Kotlin. La v1 est fonctionnellement complète, mais le scan ARCore doit encore être vérifié sur du matériel compatible.",
    de: "Offline-first-Android-App in Flutter und Dart, mit der sich Orte anhand ihres Klangs finden und wiederbesuchen lassen. ASF zeichnet bei Spaziergängen passiv kalibrierte Mikrofonpegel zusammen mit GPS auf (Rohaudio wird nie gespeichert), verwandelt sie in eine persönliche OpenStreetMap-Heatmap und erlaubt es, ruhige oder lebendige Orte mit Tags, Notizen und Fotos zu markieren. Enthalten sind eine Walk-Ansicht im Autoradio-Stil mit Live-Visualisierung und Mikrofonkalibrierung, Kartenfilter, lokale Speicherverwaltung mit CSV-/ZIP-Export sowie optionale ARCore-„Spot Bubble“-Scans, die in einem eingebetteten three.js-Viewer betrachtet werden können. Alle Daten bleiben on-device in Drift/SQLite - ohne Konten, Backend, Analytics oder Uploads; der Android-Foreground-Service und die ARCore-Aufnahme sind in Kotlin implementiert. v1 ist funktional vollständig, das ARCore-Scannen muss jedoch noch auf kompatibler Hardware verifiziert werden.",
  },
});
