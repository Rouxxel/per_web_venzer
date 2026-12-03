import { defineProject } from "../types";

export default defineProject({
  id: "pongilike",
  title: "Pongilike - 2D multiplayer Pong Game",
  image: "/images/pongilike/pingpongballart.png",
  tags: [
    "Unity",
    "C#",
    "2D Game",
    "Game Development",
    "Unity 2D Physics",
    "JSON",
    "Singleton Pattern",
    "Component Pattern",
    "Audio System",
    "Multiplayer",
    "Collision Detection",
    "Sprite painting",
    "Animation",
    "Game design",
  ],
  classifications: ["Fullstack", "Personal", "Gaming", "Standalone"],
  links: {
    github: "https://github.com/Rouxxel/Pongilike",
  },
  description: {
    en: "Unity/C# classic two-player Pong arcade game built with Unity's 2D physics system. Features physics-based ball movement with randomized direction and velocity control, collision detection for paddles and walls, an automatic scoring system with real-time UI updates and point notifications, pause/resume game flow control and a comprehensive audio system with sound effects for hits, bounces and scoring. All sprites and graphics were hand-drawn from scratch.",
    es: "Juego clásico de Pong para dos jugadores en Unity/C# con físicas 2D. Incluye movimiento de pelotas controlado por física (dirección y velocidad aleatorias), colisión con paletas y paredes, sistema automático de puntuación con notificaciones, control de flujo de pausa/reanudar y sistema de sonido con efectos para golpes, rebotes y puntuación. Todos los gráficos y sprites fueron dibujados a mano desde cero.",
    fr: "Jeu de Pong classique à deux joueurs créé avec Unity/C# et son système de physique 2D. Inclut un mouvement de balle contrôlé par la physique avec direction et vitesse aléatoires, détection de collision avec les palettes et les murs, système de score automatique avec mises à jour UI en temps réel et notifications de points, contrôle de flux pour pause/relance, et un système audio complet avec effets sonores pour les impacts, les rebonds et le score. Tous les graphiques et sprites ont été dessinés à la main.",
    de: "Klassisches Zwei-Spieler-Pong in Unity/C# mit 2D-Physik: physikbasierter Ball mit zufälliger Richtung und Geschwindigkeit, Kollision mit Schlägern und Wänden, automatisches Scoring mit UI-Updates, Pause/Fortsetzen und Soundeffekte für Treffer, Abpraller und Punkte. Alle Grafiken handgezeichnet.",
  },
});
