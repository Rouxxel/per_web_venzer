import { defineProject } from "../types";

export default defineProject({
  id: "dreamguard",
  title: "DreamGuard - Robot action safety middleware",
  image: "/images/dreamguard/logo.jpeg",
  tags: [
    "Python",
    "FastAPI",
    "React",
    "TypeScript",
    "Vite",
    "Robotics",
    "MuJoCo",
    "Physics Simulation",
    "Safety Middleware",
    "Fail-closed Design",
    "Forward Kinematics",
    "Foundation Models",
    "Event Streaming",
    "JSON Logging",
    "pytest",
    "REST API",
  ],
  classifications: ["Fullstack", "AI/Data", "Hackathon", "Industrial", "Research/Experimental", "Tooling", "Dev Tools", "Security"],
  links: {
    github: "https://github.com/Rouxxel/dreamguard",
    demo: "https://youtu.be/KkWz55FznoY",
  },
  description: {
    en: "Fail-closed safety middleware for Dream-1 robot action chunks: Dream-1 decides what a bimanual YAM robot should do, DreamGuard independently validates every action chunk before it reaches the simulator or controller, blocks unsafe or unverifiable actions and explains every decision. A blocked action is never executed - the robot holds its last approved pose and the run halts after repeated blocks. Checks cover joint position, per-row step and velocity limits, gripper ranges with clamping, finite-value validation and optional forward-kinematics workspace and end-effector separation constraints, with structured findings and a risk score per report. Verified against real Dream-1 output (61 paid inference calls: in one 20-call run 11 chunks approved and 9 blocked - all genuine joint-limit violations, zero false rejections). Ships a local MuJoCo bimanual YAM simulator with cameras, offline replay of recorded sessions, a FastAPI backend and a React dashboard streaming live safety events.",
    es: "Middleware de seguridad fail-closed para los action chunks del modelo de robot Dream-1: Dream-1 decide lo que un robot bimanual YAM debería hacer, DreamGuard valida independientemente cada chunk de acción antes de que llegue al simulador o controlador, bloquea acciones inseguras o no verificables y explica cada decisión. Una acción bloqueada nunca se ejecuta: el robot mantiene su última pose aprobada y la ejecución se detiene tras bloqueos repetidos. Las comprobaciones cubren límites de posición articular, paso por fila y velocidad, rangos de gripper con clamping, validación de valores finitos y, opcionalmente, restricciones de workspace y separación de efectores finales mediante cinemática directa, con findings estructurados y un risk score por informe. Verificado contra salida real de Dream-1 (61 llamadas de inferencia de pago: en una ejecución de 20 llamadas, 11 chunks aprobados y 9 bloqueados - todas violaciones reales de límites articulares, cero falsos rechazos). Incluye un simulador local MuJoCo de YAM bimanual con cámaras, replay offline de sesiones grabadas, un backend FastAPI y un dashboard React que transmite eventos de seguridad en vivo.",
    fr: "Middleware de sécurité fail-closed pour les action chunks du modèle de robot Dream-1 : Dream-1 décide ce qu'un robot bimanuel YAM doit faire, DreamGuard valide indépendamment chaque chunk d'action avant qu'il n'atteigne le simulateur ou le contrôleur, bloque les actions dangereuses ou non vérifiables et explique chaque décision. Une action bloquée n'est jamais exécutée : le robot conserve sa dernière pose approuvée et l'exécution s'arrête après des blocages répétés. Les vérifications couvrent les limites de position articulaire, de pas par ligne et de vitesse, les plages de gripper avec clamping, la validation de valeurs finies et, en option, les contraintes de workspace et de séparation des effecteurs finaux via cinématique directe, avec des findings structurés et un risk score par rapport. Vérifié contre la sortie réelle de Dream-1 (61 appels d'inférence payants : sur une exécution de 20 appels, 11 chunks approuvés et 9 bloqués - toutes de véritables violations de limites articulaires, zéro faux rejet). Livré avec un simulateur local MuJoCo YAM bimanuel avec caméras, replay offline des sessions enregistrées, un backend FastAPI et un dashboard React diffusant les événements de sécurité en direct.",
    de: "Fail-closed-Safety-Middleware für die Action-Chunks des Robotermodells Dream-1: Dream-1 entscheidet, was ein bimanualer YAM-Roboter tun soll; DreamGuard validiert jeden Action-Chunk unabhängig, bevor er den Simulator oder Controller erreicht, blockiert unsichere oder nicht verifizierbare Aktionen und erklärt jede Entscheidung. Eine blockierte Aktion wird nie ausgeführt: Der Roboter hält seine zuletzt genehmigte Pose und der Lauf stoppt nach wiederholten Blocks. Die Prüfungen umfassen Gelenkpositions-, Zeilenschritt- und Geschwindigkeitsgrenzen, Gripper-Bereiche mit Clamping, Finite-Value-Validierung sowie optional Workspace- und Endeffektor-Abstands-Constraints per Vorwärtskinematik, mit strukturierten Findings und einem Risk Score pro Report. Gegen echte Dream-1-Ausgaben verifiziert (61 bezahlte Inferenzaufrufe: in einem 20-Call-Lauf 11 Chunks genehmigt, 9 blockiert - alles echte Gelenklimit-Verletzungen, null Fehlverwürfe). Enthält einen lokalen MuJoCo-Bimanual-YAM-Simulator mit Kameras, Offline-Replay aufgezeichneter Sessions, ein FastAPI-Backend und ein React-Dashboard mit Live-Safety-Events.",
  },
});
