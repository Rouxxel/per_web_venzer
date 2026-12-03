import { defineProject } from "../types";

export default defineProject({
  id: "nothingness",
  title: "Nothingness - Unity 2D arcade game",
  image: "/images/nothingness/deepspace.jpeg",
  tags: [
    "Unity",
    "C#",
    "2D Game",
    "Game Development",
    "Unity 2D Physics",
    "Data Persistence",
    "JSON",
    "Singleton Pattern",
    "Component Pattern",
    "Audio System",
    "Dynamic Difficulty",
    "Collision Detection",
    "Sprite painting",
    "Animation",
    "AI orchestration",
    "Game design",
  ],
  classifications: ["Fullstack", "Personal", "Gaming", "Standalone"],
  links: {
    github: "https://github.com/Rouxxel/Nothingness",
  },
  description: {
    en: "Unity/C# 2D Arcade space shooter with 8-directional movement, dynamic difficulty scaling and a buff/debuff system. Features two enemy types (asteroids and enemy ships), several power-ups and power-downs (shield, speed boost/reduction), persistent high score tracking with JSON serialization and comprehensive audio system with custom sprites made from scratch using pixel art software.",
    es: "Juego 2D estilo arcade en Unity/C# con movimiento en 8 direcciones, escalado dinámico de dificultad y sistema de buffs/debuffs. Incluye dos tipos de enemigos (asteroides y nave enemigas), varios power-ups y power-downns (escudo, aumento/reducción de velocidad), persistencia de puntuación con serialización JSON y sistema de audio integral con sprites creados desde cero usando software para pixel art.",
    fr: "Jeu arcade 2D Unity/C# avec mouvement sur 8 directions, scaling dynamique de la difficulté et système de buffs/debuffs. Comprend deux types d’ennemis (astéroïdes et vaisseau spatial ennemi), plusieurs power-ups et power-downs (bouclier, augmentation/diminution de vitesse, augmentation/diminution de la vie), persistance du meilleur score via sérialisation JSON et système audio complet avec sprites faits maison avec pixel art software.",
    de: "Unity/C#-2D-Arcade-Weltraum-Shooter mit 8-Richtungs-Bewegung, dynamischer Schwierigkeitsskalierung und Buff/Debuff-System. Zwei Gegnertypen (Asteroiden, feindliche Schiffe), Power-ups und Power-downs (Schild, Tempo), persistente Highscores per JSON und umfassendes Audiosystem mit selbst erstellten Pixel-Art-Sprites.",
  },
});
