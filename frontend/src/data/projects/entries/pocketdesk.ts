import { defineProject } from "../types";

export default defineProject({
  id: "pocketdesk",
  title: "PocketDesk - Your PC in your pocket",
  image: "/images/pocket_desk/init_logo.jpg",
  tags: [
    "WebRTC",
    "Android",
    "Windows",
    "Remote Desktop",
    "Signaling",
    "Real-time Communication",
    "Mobile App",
    "Desktop App",
    "Security Hardening",
    "Networking",
  ],
  classifications: ["Mobile", "Desktop", "Standalone", "Personal"],
  description: {
    en: "Personal remote-access system born from a simple itch: not wanting to carry a laptop everywhere. PocketDesk turns an Android phone into a window into a Windows PC - a Windows host companion streams the desktop over WebRTC, a signaling backend brokers the connection without exposing the machine publicly, and the Android client provides host tabs and quick-action buttons for controlling the computer remotely. Security hardening is designed around private-only access (no public exposure) and phone lock, with the WebRTC stack being replaced by a hardened implementation plus legacy fallback. A personal project, kept private by choice - no public release.",
    es: "Sistema personal de acceso remoto nacido de una simple molestia: no querer llevar el portátil a todas partes. PocketDesk convierte un teléfono Android en una ventana a un PC Windows: un host companion de Windows transmite el escritorio por WebRTC, un backend de señalización negocia la conexión sin exponer la máquina públicamente, y el cliente Android ofrece pestañas de host y botones de acción rápida para controlar el ordenador remotamente. El hardening de seguridad está diseñado en torno a acceso privado únicamente (sin exposición pública) y bloqueo del teléfono, con el stack WebRTC siendo reemplazado por una implementación endurecida más fallback legacy. Un proyecto personal, mantenido privado por elección - sin lanzamiento público.",
    fr: "Système personnel d'accès à distance né d'une simple frustration : ne plus vouloir transporter son ordinateur portable partout. PocketDesk transforme un téléphone Android en fenêtre sur un PC Windows : un host companion Windows diffuse le bureau via WebRTC, un backend de signalisation négocie la connexion sans exposer la machine publiquement, et le client Android offre des onglets hôte et des boutons d'action rapide pour contrôler l'ordinateur à distance. Le durcissement de sécurité est conçu autour d'un accès strictement privé (aucune exposition publique) et du verrouillage du téléphone, le stack WebRTC étant remplacé par une implémentation durcie avec repli legacy. Un projet personnel, gardé privé par choix - pas de publication publique.",
    de: "Persönliches Remote-Access-System, geboren aus einem einfachen Wunsch: den Laptop nicht überall mitschleppen zu müssen. PocketDesk verwandelt ein Android-Handy in ein Fenster zum Windows-PC: Ein Windows-Host-Companion streamt den Desktop über WebRTC, ein Signaling-Backend vermittelt die Verbindung, ohne die Maschine öffentlich zu exponieren, und der Android-Client bietet Host-Tabs und Quick-Action-Buttons zur Fernsteuerung des Computers. Das Security-Hardening ist auf rein privaten Zugriff ausgelegt (keine öffentliche Exposition) und Phone Lock; der WebRTC-Stack wird durch eine gehärtete Implementierung mit Legacy-Fallback ersetzt. Ein persönliches Projekt, bewusst privat gehalten - kein öffentliches Release.",
  },
});
