import { defineProject } from "../types";

export default defineProject({
  id: "envrad",
  title: "Envrad - Beware of all of your surroundings",
  image: "/images/envrad/logo_envrad_512.jpg",
  tags: [
    "Flutter",
    "Dart",
    "Kotlin",
    "Android",
    "Riverpod",
    "SQLite",
    "Drift",
    "BLE",
    "Wi-Fi",
    "flutter_map",
    "GPS",
    "go_router",
    "Privacy",
    "Android Studio",
  ],
  classifications: ["Fullstack", "Mobile", "Privacy", "Personal", "Research/Experimental", "Standalone"],
  links: {
    //github: "https://github.com/Rouxxel/simple-chat",
    demo: "https://youtu.be/7YgX1BYZkmo",
  },
  description: {
    en: "Privacy-focused Flutter Android app that passively maps your nearby wireless environment with simultaneous BLE and Classic Bluetooth scanning plus Wi-Fi AP discovery. It tracks devices over time, smooths RSSI into qualitative proximity, correlates identities across randomized addresses and scores explainable suspicion with anomaly and possible-interference alerts; all fully on-device (Drift/SQLite, no cloud or account). There is also a plan to possibly add external Raspberry Pi modules over USB-C or Lightning for wider-spectrum sensing and better results. Released under the Envrad Non-Commercial Source License 1.0: source-available for non-commercial use with mandatory attribution; commercial use requires a separate written agreement.",
    es: "Aplicación Android enfocada en la privacidad, construida con Flutter, que observa pasivamente el entorno inalámbrico cercano: escaneo simultáneo BLE y Bluetooth Classic, descubrimiento de APs Wi-Fi, seguimiento de proximidad basado en RSSI, correlación de identidades entre direcciones MAC aleatorizadas y puntuación de sospecha explicable con alertas de anomalías y posible interferencia; todo completamente en el dispositivo (Drift/SQLite, sin nube ni cuenta). También hay un plan para añadir posiblemente módulos externos con Raspberry Pi por USB-C o Lightning para un espectro más amplio y mejores resultados. Publicado bajo la Envrad Non-Commercial Source License 1.0: código fuente disponible para uso no comercial con atribución obligatoria; el uso comercial requiere un acuerdo escrito aparte.",
    fr: "Application Android axée sur la confidentialité, construite avec Flutter, qui observe passivement l'environnement sans fil à proximité : scan BLE et Bluetooth Classic simultanés, découverte de points d'accès Wi-Fi, suivi de proximité basé sur le RSSI, corrélation d'identités entre adresses MAC randomisées et score de suspicion explicable avec alertes d'anomalies et d'interférence possible; le tout entièrement sur l'appareil (Drift/SQLite, sans cloud ni compte). Il est également prévu d'ajouter éventuellement des modules externes Raspberry Pi via USB-C ou Lightning pour une couverture spectrale plus large et de meilleurs résultats. Publié sous la Envrad Non-Commercial Source License 1.0 : code source disponible pour un usage non commercial avec attribution obligatoire ; tout usage commercial nécessite un accord écrit séparé.",
    de: "Datenschutzorientierte Flutter-Android-App, die passiv die nahe drahtlose Umgebung kartiert: gleichzeitiges BLE- und Classic-Bluetooth-Scanning plus Wi-Fi-AP-Erkennung. Sie verfolgt Geräte über die Zeit, glättet RSSI zu qualitativer Nähe, korreliert Identitäten über randomisierte Adressen und bewertet erklärbare Verdachtsmomente mit Anomalie- und Störwarnungen - vollständig on-device (Drift/SQLite, keine Cloud, kein Konto). Geplant sind optional externe Raspberry-Pi-Module über USB-C oder Lightning für breiteres Spektrum und bessere Ergebnisse. Veröffentlicht unter der Envrad Non-Commercial Source License 1.0: Quellcode für nicht-kommerzielle Nutzung mit Pflicht zur Namensnennung verfügbar; kommerzielle Nutzung erfordert eine gesonderte schriftliche Vereinbarung.",
  },
});
