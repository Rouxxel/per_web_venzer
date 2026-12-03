import type { ProjectClassification } from "./projectClassifications";

export interface Project {
  title: string;
  description: string;
  tags: string[];
  classifications: ProjectClassification[];
  github?: string;
  demo?: string;
  live_demo?: string;
  image?: string;
}

export const projects_en: Project[] = [
  {
    title: "Siemens - High-Frequency Real Time Monitoring System",
    image: "/images/siemens/siemens_logo.png",
    description:
      "This is a joint project between RWTH Aachen university, Weiss spindletechnologies and Siemens; I architected, developed, tested and deployed a production-grade, multi-threaded real-time high-frequency monitoring backend system. The Python-based system ingests high-volume sensor data via a message broker (MQTT), monitors and analyzes machine runtime behavior and exports CSV outputs and Pandas/Matplotlib visualizations for further analysis. Source code and demos are not public (Siemens proprietary).",
    tags: [
      "Python",
      "Backend",
      "Real-time",
      "Pandas",
      "NumPy",
      "EDA",
      "Matplotlib",
      "SciPy",
      "Multithreading",
      "Message Broker",
      "Docker",
      "Git",
      "CI/CD",
      "Industrial",
    ],
    classifications: ["Backend", "Professional", "Industrial", "Standalone", "Research/Experimental"],
  },
  {
    title: "Langdrill - Educational platform (Stealth startup)",
    image: "/images/langdrill/langdrill_logo.png",
    description:
      "As a frontend developer, I worked on an AI-enhanced educational platform built on a React+TS frontend framework and Python-based FastAPI backend. It features role-based access for teachers/students, AI-powered exercise generation (writing, reading, listening with TTS and coversation with AI/voice agent), classroom management, assignment tracking, student analytics and template system. It was also connected to a Supabase database (PostgreSQL) for user authentication and data storage.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Generative AI",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "OpenAI API",
      "Redis",
      "Supabase",
      "PostgreSQL",
      "shadcn/ui",
      "Radix UI",
      "TanStack Query",
      "React Router",
      "Figma",
      "UX/UI Design",
      "REST API",
      "JWT",
      "Render",
      "Vercel"
    ],
    classifications: ["Frontend", "Database", "Web", "AI/Data", "Professional", "Educational"],
    github: "https://github.com/Rouxxel/langdrill",
    live_demo: "https://langdrill.vercel.app",
  },
  {
    title: "Beeing - The higher version of you",
    image: "/images/beeing/beeing_logo.png",
    description:
      "AI-powered sound-healing platform for personalized affirmations and guided meditation: users configure mode, mood, voice and optional soundscape; an LLM writes the script, multi-provider TTS synthesizes audio and playback layers in breathing guidance, ambient soundscapes and post-session wellness check-ins. Monorepo with Next.js 16/React 19/TypeScript frontend (FlowController session flow) and FastAPI/Python backend (Pydantic v2) orchestrating Gemini/OpenRouter generation, ElevenLabs/Soniqo/Deepgram/GPT Audio TTS, ElevenLabs STT and voice cloning, with Supabase/PostgreSQL auth (deferred anonymous sessions, email/password, Google OAuth, session claiming) and Storage for voices and soundscapes. Separate internal analytics dashboard (React/Vite + FastAPI) tracks users, sessions, AI/TTS/STT costs, wellness, voice input, soundscapes and infrastructure. Tested with pytest, Vitest and Playwright; CI/CD and security via GitHub Actions; deployed on Vercel, Railway and Render.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Python",
      "FastAPI",
      "Pydantic",
      "Generative AI",
      "Gemini API",
      "OpenRouter",
      "ElevenLabs",
      "Deepgram",
      "OpenAI API",
      "TTS",
      "STT",
      "Supabase",
      "PostgreSQL",
      "OAuth",
      "REST API",
      "JWT",
      "Vite",
      "pytest",
      "Vitest",
      "Playwright",
      "GitHub Actions",
      "CI/CD",
      "Vercel",
      "Railway",
      "Render",
    ],
    classifications: ["Fullstack", "Database", "Web", "AI/Data", "Professional", "AR"],
    //github: "",
    //live_demo: "https://beeing.com",
    //demo: "https://youtu.be/",
  },
  {
    title: "Simple Chat - AI-powered chatbot app",
    image: "/images/simple_chat/ic_launcher.jpeg",
    description:
      "AI-powered chatbot app built with a Flutter mobile client and Python-based FastAPI backend deployed on Render, using Gemini 2.5 Flash API and Supabase for user authentication, persistent chat history and user preferences and log in. The app is designed to be a way for users to converse with an AI chatbot with a personality of their choosing and maintain somewhat lasting conversation with it, although context and longterm memory remains a problem.",
    tags: [
      "Flutter",
      "Dart",
      "Python",
      "FastAPI",
      "Supabase",
      "PostgreSQL",
      "Generative AI",
      "Gemini API",
      "REST API",
      "JWT",
      "Render",
      "Docker",
      "Android Studio"
    ],
    classifications: ["Fullstack", "Mobile", "Database", "AI/Data", "Personal"],
    github: "https://github.com/Rouxxel/simple-chat",
  },
  {
    title: "Envrad - Beware of all of your surroundings",
    image: "/images/envrad/logo_envrad_512.jpg",
    description:
      "Privacy-focused Flutter Android app that passively maps your nearby wireless environment with simultaneous BLE and Classic Bluetooth scanning plus Wi-Fi AP discovery. It tracks devices over time, smooths RSSI into qualitative proximity, correlates identities across randomized addresses and scores explainable suspicion with anomaly and possible-interference alerts; all fully on-device (Drift/SQLite, no cloud or account). There is also a plan to possibly add external Raspberry Pi modules over USB-C or Lightning for wider-spectrum sensing and better results. Released under the Envrad Non-Commercial Source License 1.0: source-available for non-commercial use with mandatory attribution; commercial use requires a separate written agreement.",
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
    //github: "https://github.com/Rouxxel/simple-chat",
    demo: "https://youtu.be/7YgX1BYZkmo",
  },
  {
    title: "Lol Coach - Rift Rewind platform for coaching",
    image: "/images/rift_rewind/logo_helmet.jpeg",
    description:
      "League of Legends coaching dashboard with a React+TS frontend and FastAPI backend that interfaces with the Riot Games API for match history, champion data and performance analytics. The webapp features a selection of pages for the user to go into detail about their match history, heroes sinergy, predictions among other things, always with a floating bubble to open a chatbot assistant that contains the context of the current page they are so they can obtain more precise insights.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "FastAPI",
      "Gemini API",
      "Python",
      "Riot Games API",
      "Game Analytics",
      "Context-aware chatbot",
      "REST API",
      "Docker",
      "Redis",
      "AWS",
      "Render",
      "Vercel"
    ],
    classifications: ["Fullstack", "Web", "AI/Data", "Hackathon", "Gaming"],
    github: "https://github.com/Rouxxel/rift_rewind_hckthn_frontnd",
    demo: "https://youtu.be/9y8Wq2M8i0E",
    live_demo: "https://rift-rewind-hckthn-frontnd.vercel.app",
  },
  {
    title: "TuneTools - Personalized music for your day",
    image: "/images/tune_tools/logo-disk.jpeg",
    description:
      "Pipeline that turns daily context (news, weather, calendar) into personalized songs: an LLM generates music specs and lyrics, the YuE model synthesizes audio on RunPod and Gemini API creates album artwork to end up with a song for the user. Frontend is deployed on Vercel, Backed on Railway and it is connected to a Supabase database for user authentication, data collection and output (audio and artwork) preservation.",
    tags: [
      "React",
      "TypeScript",
      "Kiro",
      "FastAPI",
      "REST API",
      "Gemini API",
      "Python",
      "Supabase",
      "YuE",
      "RunPod",
      "LLM",
      "Generative AI",
      "Docker",
      "Vercel",
      "Railway",
      "Google Auth"
    ],
    classifications: ["Fullstack", "Web", "Database", "AI/Data", "Hackathon"],
    github: "https://github.com/peres84/TuneTools",
    demo: "https://youtu.be/93G2gHTA_DU",
  },
  {
    title: "Fintech CheckAI - Financial Fact checker",
    image: "/images/fintech_checkai/opt_logo.jpg",
    description:
      "Fact-checking platform that verifies claims made in YouTube videos against official company quarterly reports with immutable versioned storage. Built with React+TS frontend and FastAPI backend, it uses Tower.dev + Apache Iceberg for document storage, RunPod for OCR/audio transcription and LangChain + OpenAI for AI-powered analysis with credibility scoring and follow-up chat capabilities.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "FastAPI",
      "Python",
      "OpenAI API",
      "LangChain",
      "Tower.dev",
      "Apache Iceberg",
      "RunPod",
      "Generative AI",
      "REST API",
      "Tailwind CSS",
      "shadcn/ui",
      "Docker",
      "ImageKit",
      "yt-dlp"
    ],
    classifications: ["Fullstack", "Web", "Finance/Fintech", "AI/Data", "Hackathon"],
    github: "https://github.com/peresramirez/FintechCheckAI",
  },
  {
    title: "Bachelor Thesis (Machine Learning)",
    image: "/images/thesis/graduation.png",
    description:
      "Comparative study of ML classification models for early diabetes detection on BRFSS 2015 health indicators: modular Python pipeline with Decision Tree, Logistic Regression, Random Forest and SVM, plus EDA, SMOTE resampling, JSON config and centralized logging and results.",
    tags: [
      "Python",
      "scikit-learn",
      "pandas",
      "numpy",
      "ML",
      "Classifications",
      "Decision Tree",
      "Logistic Regression",
      "Random Forest",
      "SVM",
      "SMOTE",
      "EDA",
      "matplotlib",
      "seaborn",
      "Data science"
    ],
    classifications: ["AI/Data", "Research/Experimental", "MLOps", "University", "Personal"],
    github: "https://github.com/Rouxxel/thesis-bachelor",
  },
  {
    title: "Emotional Detection Deep Learning model",
    image: "/images/deep_learning/deep_learning.png",
    description:
      "Deep learning project for detecting 7 emotions from grayscale face images using transfer learning (DenseNet121) and a custom CNN, with CLI, webcam UI so it is possible to test the trained model live with their own faces, FER dataset from Kaggle and optional TFLite/TensorRT/ONNX optimization.",
    tags: [
      "Python",
      "TensorFlow",
      "Deep Learning",
      "EDA",
      "CNN",
      "DenseNet121",
      "Transfer Learning",
      "Emotion Detection",
      "Computer Vision",
      "OpenCV",
      "FER",
      "Kaggle",
      "pandas",
      "numpy",
      "matplotlib",
      "Docker",
      "pytest"
    ],
    classifications: ["AI/Data", "Research/Experimental", "MLOps", "University"],
    github: "https://github.com/Rouxxel/Emotion_detection_DL_model_from_images",
  },
  {
    title: "Drone sound detection Machine Learning models",
    image: "/images/drone_detection/drone.png",
    description:
      "ML project for detecting and classifying the sound profile of a drone, a helicopter and background audio using CNN (Tiny and Robust) and traditional ML (Random Forest, SVM, XGBoost, Gradient Boosting) with MFCC features; target use case is to embedd it as a bulletproof vest add-on for omindirectional drone detection for preemptive alert to individual soldiers in the field.",
    tags: [
      "Python",
      "TensorFlow",
      "Keras",
      "scikit-learn",
      "EDA",
      "ML",
      "DL",
      "CNN",
      "Audio Classifications",
      "Audio Recognition",
      "MFCC",
      "Librosa",
      "Random Forest",
      "SVM",
      "XGBoost",
      "Gradient Boosting",
      "pandas",
      "numpy",
      "matplotlib"
    ],
    classifications: ["AI/Data", "MLOps", "Hackathon", "Military", "Research/Experimental"],
    github: "https://github.com/Rouxxel/drone_sound_profile_detection",
  },
  {
    title: "FFAO - Fluid Flow Around an Object ML models",
    image: "/images/FFAO/around_object.png",
    description:
      "Research codebase for 2D incompressible flow around a cylinder: a reproducible pipeline from staged CFD datasets (Zenodo Re ≈ 100 and optional LBM generation) through Zarr/HDF5 import, CFD validation figures, and ML predictors that treat velocity, pressure, and vorticity as physical fields-not generic images. Hydra-driven Stage 1 runs import → validation → baseline eval → CNN training with optional ConvLSTM rollout and FNO experiments via `main.py` and the `ffaoml` package (FlowDataset, physics helpers, checkpoints, metrics). Dual-licensed: source code and documentation under Apache License 2.0; datasets, model checkpoints, figures and other research artifacts under CC BY 4.0 - attribution required in both cases.",
    tags: [
      "Python",
      "PyTorch",
      "CFD",
      "Fluid dynamics",
      "Hydra",
      "Zarr",
      "HDF5",
      "CNN",
      "ConvLSTM",
      "FNO",
      "MLOps",
      "Zenodo",
      "Navier-Stokes",
      "Physics-informed ML",
      "pytest",
      "GitHub Actions",
    ],
    classifications: ["AI/Data", "MLOps", "Personal", "Research/Experimental"],
    github: "https://github.com/Rouxxel/FFAO_ML_project",
  },
  {
    title: "Machine Learning Models repository",
    image: "/images/ml_various/ml_various.png",
    description:
      "Compilation of ML projects: classifications (Iris, breast cancer, Titanic, diabetes with Decision Tree, Logistic Regression, KNN, Random Forest, SVM), regression (company profit) clustering (customer segmentation with K-Means and Hierarchical), using Python notebooks, scikist/-learn and other related libraries.",
    tags: [
      "Python",
      "scikit-learn",
      "pandas",
      "numpy",
      "EDA",
      "ML",
      "Clustering",
      "Decision Tree",
      "Logistic Regression",
      "KNN",
      "Random Forest",
      "SVM",
      "K-Means",
      "Hierarchical Clustering",
      "Linear Regression",
      "matplotlib",
      "seaborn"
    ],
    classifications: ["AI/Data", "MLOps", "University", "Research/Experimental"],
    github: "https://github.com/Rouxxel/ai_general",
  },
  {
    title: "Reusable code snippets in-repository",
    image: "/images/python-various/web_programming_background.jpg",
    description:
      "Originally a python-only repository with a handful of terminal games written on scripts; nowadays I use it to store any kind of code snippet from any language that I have used that could be reused in future projects. There are utils, terminal games, games with UI, examples of API calls, UI components and even full deployable backend templates (RESTful, GraphQL and WebSocket). It is in constant growth because with each project I always end up extracting something that might be useful in the future",
    tags: [
      "Python",
      "C#",
      "Java",
      "Typescript",
      "React",
      "Tailwind CSS",
      "Nginx",
      "Linux",
      "Docker",
      "API integration",
      "Chrome extensions",
      "UI components",
      "Backend templates",
    ],
    classifications: ["Backend", "Tooling", "Personal", "Dev Tools"],
    github: "https://github.com/Rouxxel/python-various",
  },
  {
    title: "HelpVenz - Logistics and Aid for Venezuela",
    image: "/images/helpvenz/logo.jpg",
    description:
      "Humanitarian aid coordination platform for Venezuela after the June 2026 earthquake. Mobile-first, Spanish-first platform that works with weak connection: unified feed for needs (rescue, water, medicine) and offers, person registry (missing/safe/deceased) searchable by name/age/zone, shelter offers/requests, affected buildings reporting with damage level and rescue priority, map view with clustering and live dashboard. Features 'Brújula' AI assistant (LangChain ReAct over MiniMax M3) that queries HelpVenz database and web (Tavily) with live tool usage display. No registration required, real-time updates via Supabase Realtime, bilingual (ES/EN), Web Push notifications and PWA. Built with Next.js 16 frontend, FastAPI backend, Supabase PostgreSQL (RLS for public reads, backend writes for security) and deployed on Vercel + FastAPI Cloud.",
    tags: [
      "Next.js",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "Supabase",
      "PostgreSQL",
      "Realtime",
      "Row Level Security",
      "MapLibre GL",
      "PWA",
      "MiniMax M3",
      "LangChain",
      "Tavily",
      "AI Assistant",
      "Rate Limiting",
      "CORS",
      "Cloudflare Turnstile",
      "Vercel",
      "FastAPI Cloud",
      "Disaster Response",
      "i18n"
    ],
    classifications: ["Fullstack", "Personal","Database","Web","Humanitarian","Disaster Relieve"],
    github: "https://github.com/peresramirez/helpvenz",
    live_demo: "https://helpvenz.vercel.app/",
  },
  {
    title: "MaxxWatt - Energy Management Platform",
    image: "/images/maxxwatt/lightning.png",
    description:
      "Berlin Energy Hackathon 2025 submission: BESS monitoring and management platform with real-time analytics, anomaly detection and energy forecasting for Li-Ion Batteries used in Solar Panel systems for energy storage and management. System architecture and component design were modeled in Draw.io. FastAPI backend with SSE streaming and React dashboard (Vite, shadcn-ui, Tailwind).",
    tags: [
      "Python",
      "React",
      "TypeScript",
      "Vite",
      "shadcn-ui",
      "Tailwind CSS",
      "Live monitoring system",
      "Pandas",
      "Numpy",
      "Matplotlib",
      "Scikit-Learn",
      "SSE",
      "BESS",
      "Energy Management",
      "Anomaly Detection",
      "EDA",
      "Draw.io",
      "Software Architecture"
    ],
    classifications: ["Fullstack", "Web", "AI/Data", "Hackathon", "Industrial"],
    github: "https://github.com/Rouxxel/maxxwatt_hackathon",
    demo: "https://www.youtube.com/watch?v=sgxkg72gOhw",
  },
  {
    title: "MAXergy app - Your green planer helper",
    image: "/images/maxergy/logo_bckgrnd_512.jpg",
    description:
      "AI-powered home energy upgrade planner for households. Features a mobile-first TanStack Start frontend and a FastAPI backend with Gemini API integration for personalized advice. Powered by a production-grade residential energy modeling pipeline that simulates BDEW H0 load profiles, degree-day heating, PV sizing and annuity financing across 6 upgrade scenarios. Highlights rigorous research where four price forecasting models (Constant, Trend, ETS, SARIMA) were backtested against Destatis indices (2019–2025)",
    tags: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Vite",
      "TanStack Start/Router/Query",
      "Zustand",
      "Tailwind CSS",
      "shadcn-ui",
      "Gemini API",
      "Pandas",
      "Matplotlib",
      "BDEW",
      "Price Forecasting",
      "Docker",
      "Energy Management/Planning",
      "Solar PV",
    ],
    classifications: ["Fullstack", "Web", "Mobile", "AI/Data", "Hackathon", "Research/Experimental"],
    github: "https://github.com/Rouxxel/MAXergy",
    demo: "https://youtu.be/33z1vDMA3CQ",
  },
  {
    title: "Nothingness - Unity 2D arcade game",
    image: "/images/nothingness/deepspace.jpeg",
    description:
      "Unity/C# 2D Arcade space shooter with 8-directional movement, dynamic difficulty scaling and a buff/debuff system. Features two enemy types (asteroids and enemy ships), several power-ups and power-downs (shield, speed boost/reduction), persistent high score tracking with JSON serialization and comprehensive audio system with custom sprites made from scratch using pixel art software.",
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
    github: "https://github.com/Rouxxel/Nothingness",
  },
  {
    title: "Pongilike - 2D multiplayer Pong Game",
    image: "/images/pongilike/pingpongballart.png",
    description:
      "Unity/C# classic two-player Pong arcade game built with Unity's 2D physics system. Features physics-based ball movement with randomized direction and velocity control, collision detection for paddles and walls, an automatic scoring system with real-time UI updates and point notifications, pause/resume game flow control and a comprehensive audio system with sound effects for hits, bounces and scoring. All sprites and graphics were hand-drawn from scratch.",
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
    github: "https://github.com/Rouxxel/Pongilike",
  },
  {
    title: "Atryon Chrome Extension - Your virtual try-on",
    image: "/images/atryon_extension/logo.jpeg",
    description:
      "Chrome extension for virtual try-on: pick a garment from the page or by drag-and-drop, add your photo and get an AI-generated try-on result. Side panel UI with content script for \"select from page\"; FastAPI backend that performs calls to the Black Forest Labs API for their FLUX model for multi-image composition (MIC), with polling and download endpoints. Extra endpoints for future projects feat Text-To-Image (TTI) and Image Edit With Mask (IDWM) generation.",
    tags: [
      "Chrome Extension",
      "Manifest V3",
      "JavaScript",
      "HTML",
      "CSS",
      "Python",
      "FastAPI",
      "Uvicorn",
      "Black Forest Labs",
      "FLUX model",
      "Virtual Try-On",
      "Multi-Image Composition (MIC)",
      "Image AI",
      "Docker",
      "SlowAPI",
      "Text-To-Image (TTI)",
      "Chrome APIs"
    ],
    classifications: ["Fullstack", "Web", "AI/Data", "Personal", "AR"],
    github: "https://github.com/Rouxxel/atryon_chrome_extension",
    demo:"https://youtu.be/chbujM2-rrA",
  },
  {
    title: "Prod Watch - Inventory and cashier system",
    image: "/images/prod_watch/logo_downscaled.jpg",
    description:
      "Multi-tenant SaaS inventory and point-of-sale system for businesses with one or more warehouses. Built with React 19 + TanStack Start frontend and Spring Boot 3 + Java 17 backend, it features stock movements (/IN /OUT /TRANSFER /ADJUSTMENT), cashier with multi-warehouse cart, transaction history, audit log and ecosystem-based multi-tenancy with RBAC. Uses Supabase PostgreSQL with Flyway migrations and Supabase Auth for JWT authentication.",
    tags: [
      "React",
      "TypeScript",
      "TanStack Start",
      "TanStack Router",
      "TanStack Query",
      "Tailwind CSS",
      "shadcn/ui",
      "Java",
      "Spring Boot",
      "JPA",
      "Flyway",
      "PostgreSQL",
      "Supabase",
      "REST API",
      "Redis",
      "JWT",
      "Multi-tenancy",
      "RBAC",
      "Docker",
      "Vercel",
      "Render"
    ],
    classifications: ["Fullstack", "Database", "Web", "Personal", "Industrial", "Finance/Fintech", "Logistics/Supply Chain"],
    github: "https://github.com/Rouxxel/Prod_Watcher",
    //demo: "",
    live_demo: "https://prod-watcher.vercel.app/"
  },
  {
    title: "CorpuScan - Financial document summarization",
    image: "/images/corpus_scan/logo.jpeg",
    description:
      "Collaborated on a Big Berlin Hack project: CorpuScan turns dense financial documents into short executive video briefings and provides AI-powered audit investigation. Users upload a PDF, paste a URL, or type a query for video generation; or upload financial documents (CSV, TXT, XLSX, PDF, DOCX) for fraud investigation. The multi-agent pipeline (Gemini 2.5 Pro, OpenAI) extracts key financials, writes scripts, generates voiceover via ElevenLabs TTS, renders motion graphics with Hera API and performs DFS-based document graph analysis with cross-file discrepancy detection and evidence-backed findings.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "Python",
      "FastAPI",
      "Gemini API",
      "OpenAI API",
      "Generative AI",
      "ElevenLabs",
      "Hera API",
      "Tavily",
      "Cognee",
      "ffmpeg",
      "LLM",
      "Multi-agent",
      "Document Graph",
      "Fraud Detection",
      "Audit Investigation",
      "REST API",
      "Docker",
      "Vercel",
      "Business",
      "Finance",
      "Railway",
    ],
    classifications: ["Fullstack", "Web", "AI/Data", "Hackathon", "Finance/Fintech"],
    github: "https://github.com/peres84/corpuscan",
    demo: "https://youtu.be/tFiiEdAA90Q",
  },
  {
    title: "Companion Sonion - VSCode extension",
    image: "/images/companion_sonion/logo_companion.png",
    description:
      "VS Code extension and standalone Electron desktop app that brings animated companions into your workspace. The VS Code extension offers Panel and Explorer render modes with drag-and-drop movement, mouse wheel resize, custom assets (GIF/PNG/WebM), profile save/load, import/export and persistent state. The standalone app provides transparent frameless windows that stay on top of other applications with system tray integration, keyboard shortcuts and asset caching. Built for fun and customization. Released under the Polyform Noncommercial License 1.0.0: free for personal, research, educational and non-profit use with attribution; commercial use requires separate written permission.",
    tags: [
      "TypeScript",
      "VS Code Extension",
      "Electron",
      "Node.js",
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Vanilla JS",
      "UX/UI Design",
      "Animation",
      "Developer Tools",
      "Productivity",
      "Customization",
      "Interactive UI",
      "Desktop App",
      "System Tray"
    ],
    classifications: ["Frontend", "Personal", "Tooling", "Dev Tools", "Standalone", "Desktop"],
    live_demo: "https://marketplace.visualstudio.com/items?itemName=Rouxxel.companion-sonion",
    github: "https://github.com/Rouxxel/companion_sonion",
    demo: "https://youtu.be/dRxlxQuYZBY",
  },
  {
    title: "CTAS - Configurable Token Authentication System",
    image: "/images/ctas/CTAS_512.jpg",
    description:
      "Standalone, self-hosted authentication service written in Rust that decouples auth from your application. Issues short-lived Ed25519-signed JWT access tokens and opaque refresh tokens with session families, so refresh-token reuse triggers full family revocation; supports logout and logout-all with optional SQLite persistence that survives restarts. API services validate tokens locally through a drop-in middleware (Layer 1 guards) using the published JWKS endpoint - no database or per-request call to the auth server. Organized as a Cargo workspace (auth-core, auth-server, auth-middleware, authd CLI, example-api), fully driven by JSON configuration files with env-var overrides, and ships with Docker Compose, Render/Railway deployment guides, a Postman collection and a normative protocol specification. Released under the CTAS License 1.0: source-available for non-commercial use with required attribution; commercial use requires a separate agreement.",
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
    //github: "https://github.com/Rouxxel/CTAS",
  },
  {
    title: "Monitor bar - Your resource device monitoring tool",
    image: "/images/mb/Monitor_b_logo_256.jpg",
    description:
      "Cross-platform monitor-bar monorepo (Windows shipping first): lightweight MonitorBar desktop app in WPF/.NET 10 with MVVM and dependency injection across App, Core, UI, Platform, and Infrastructure layers. A dockable edge bar and tray UI poll CPU, memory, GPU/VRAM, disk, network, and battery via Win32 APIs and performance counters (no third-party sensors in v1), reserving screen space with the appbar API. Settings cover themes (including custom colors), multi-monitor placement, overlay opacity, start with Windows, and diagnostics; 98 automated tests and GitHub Actions CI on windows-latest. Linux and iOS ports are planned.",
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
    //github: "https://github.com/Rouxxel/MB_native",
  },
  {
    title: "Cogmerge - Collaboration developer tool",
    image: "/images/cogmerge/cogmerge.svg",
    description:
      "Cogmerge preserves the 'why' behind code decisions across a team - rejected alternatives, deliberate omissions and load-bearing constraints that vanish when an agent conversation closes. Unlike Git, which indexes what exists, it indexes reasoning by code surface (path:symbol) via Cognee and Qdrant. SEAL captures intent from finished branches through agent subagents; CHECK retrieves matching records before merges and blocks contradictions with the original author's rationale. Zero-dependency Python stdlib install into any repo, works with Claude Code, Cursor and Codex via agent skills and AGENTS.md - no CLI daemon, no MCP server. Optional Slack slash command for querying team memory without leaving chat.",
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
    //live_demo: "",
    //demo: "",
    github: "https://github.com/peresramirez/Cogmerge",
  },
  {
    title: "Drone battery performance prediction system",
    image: "/images/drone_battery_prfmnce/drone_battery.png",
    description:
      "Hybrid physics + ML system for predicting and optimizing drone battery performance in cold environments. A 4-layer architecture: a feature engineering pipeline extracts 22 time-series features (thermal, electrical, motion) from raw telemetry; a PyTorch LSTM network forecasts next-step voltage and battery temperature using a sliding window; an Equivalent Circuit Model + lumped thermal simulator provides a physics baseline that the ML layer corrects residually; and a rule-based controller triggers current limiting and thermodynamic preheating based on predictions. Verified with a Hypothesis property-based test suite covering physics, model states, data transforms and controller boundaries.",
    tags: [
      "Python",
      "PyTorch",
      "LSTM",
      "scikit-learn",
      "TensorFlow",
      "EDA",
      "ML",
      "Deep Learning",
      "Time-Series",
      "Physics Simulation",
      "Hybrid Model",
      "Feature Engineering",
      "Performance Prediction",
      "Hypothesis",
      "Property-Based Testing",
      "pandas",
      "numpy",
      "matplotlib",
      "SciPy",
    ],
    classifications: ["AI/Data", "MLOps", "Hackathon", "Research/Experimental", "Industrial", "Military"],
    github: "https://github.com/Rouxxel/drone_battery_performance_prediction",
  },
  {
    title: "Ranting Chant - Housing middleman platform",
    image: "/images/ranting_chant/frut_logo.jpeg",
    description:
      "Full-stack property ops platform with a Frutiger Aero design. Tenants report housing and maintenance issues through natural-language chat with optional voice input; Google Gemini classifies requests by type, urgency, sentiment and escalation. Managers and owners use role-based dashboards to filter, approve and resolve requests, coordinate vendors and trigger email/SMS notifications via Resend and Twilio; possesses ElevenLabs and Gradium powering transcription and text-to-speech. Features a production-ready PostgreSQL database schema with normalized tables (units, request status/assignment history), Row Level Security (RLS) policies and Supabase Auth mapping.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "TanStack Router",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "Python",
      "FastAPI",
      "Gemini API",
      "Generative AI",
      "ElevenLabs",
      "Twilio",
      "REST API",
      "PostgreSQL",
      "Supabase",
      "RLS",
      "MCP",
      "Docker",
      "Render",
      "Property Management",
    ],
    classifications: ["Fullstack", "Web", "Database", "Hackathon", "AI/Data", "MCP"],
    github: "https://github.com/Rouxxel/ranting_chant",
    demo: "https://youtu.be/IO3J0MM25KE",
    live_demo: "https://ranting-chant.vercel.app/",
  },
  {
    title: "VERITAS protocol PPAVI - Privacy first",
    image: "/images/veritas_ppavi/logo.png",
    description:
      "Privacy-Preserving Age Verification Infrastructure (PPAVI) - the v1 reference implementation of the VERITAS protocol. Monorepo MVP with a React + TanStack Start frontend (untrusted presentation layer on Cloudflare Workers), an ASP.NET Core 8 public REST API (multipart document intake, orchestration, one-time private-key delivery), a Rust gRPC cryptographic core (Ed25519 keys, issuer-scoped PseudoID, credential signing) and Supabase/PostgreSQL for public credential metadata only. Core privacy invariant: verify identity once, discard the document, retain only cryptographic proof, no PII, OCR output, or private keys stored server-side; the frontend never parses documents or performs crypto. The full registration pipeline is wired and testable end-to-end locally with synthetic documents; real government ID extraction and production HMAC/key custody remain deferred. Released under the VERITAS PPAVI Source License 1.0 (Attribution and Non-Commercial Use): source-available for personal, academic and non-profit use with required attribution; commercial use requires prior written permission.",
    tags: [
      "React",
      "TypeScript",
      "TanStack Start",
      "TanStack Router",
      "Vite",
      "Tailwind CSS",
      "Cloudflare Workers",
      "Rust",
      "gRPC",
      "C#",
      "ASP.NET Core",
      ".NET",
      "Supabase",
      "PostgreSQL",
      "REST API",
      "Zod",
      "Docker",
      "Vitest",
      "Playwright",
    ],
    classifications: ["Fullstack", "Web", "Personal", "Privacy", "Government"],
    //live_demo: "",
    //demo: "",
    //github: "",
  },
  {
    title: "F1 penalty predictor - Anticipate stewards",
    image: "/images/f1_penalty_predictor/f1_predictor_512.jpg",
    description:
      "Research pipeline for analyzing Formula 1 stewarding decisions through two complementary lenses: a supervised XGBoost model (V1/V2) that learns how FIA stewards actually assign penalty severity and a deterministic normative rules engine encoding one documented interpretation of racing regulations. A dataset pipeline ingests FIA decision PDFs (2019 + 2025), enriches incidents with Ergast and FastF1 telemetry and produces labeled driver-rows for 3-class prediction (no penalty / minor / major). V1 reaches validation macro-F1 0.402 (train 2019, val 2025); the normative engine generates deviation reports where real stewarding diverges from the rule-based baseline (52.6% agreement overall, 79.8% excluding manual-review rows). Includes ablation studies, leakage-safe feature specs and pytest-backed ML tooling; seasons 2020–2024 and held-out test splits remain on the roadmap.",
    tags: [
      "Python",
      "XGBoost",
      "scikit-learn",
      "pandas",
      "Parquet",
      "FastF1",
      "Machine Learning",
      "Classification",
      "Feature Engineering",
      "pytest",
      "PDF Parsing",
      "Data Pipeline",
      "Formula 1",
    ],
    classifications: ["Personal","AI/Data","MLOps","Research/Experimental","Educational"],
    //live_demo: "",
    //demo: "",
    github: "https://github.com/Rouxxel/f1_penalty_predictor",
  },
  {
    title: "DreamGuard - Robot action safety middleware",
    image: "/images/dreamguard/logo.jpeg",
    description:
      "Fail-closed safety middleware for Dream-1 robot action chunks: Dream-1 decides what a bimanual YAM robot should do, DreamGuard independently validates every action chunk before it reaches the simulator or controller, blocks unsafe or unverifiable actions and explains every decision. A blocked action is never executed - the robot holds its last approved pose and the run halts after repeated blocks. Checks cover joint position, per-row step and velocity limits, gripper ranges with clamping, finite-value validation and optional forward-kinematics workspace and end-effector separation constraints, with structured findings and a risk score per report. Verified against real Dream-1 output (61 paid inference calls: in one 20-call run 11 chunks approved and 9 blocked - all genuine joint-limit violations, zero false rejections). Ships a local MuJoCo bimanual YAM simulator with cameras, offline replay of recorded sessions, a FastAPI backend and a React dashboard streaming live safety events.",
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
    github: "https://github.com/Rouxxel/dreamguard",
    demo: "https://youtu.be/KkWz55FznoY",
  },
  {
    title: "WorthJob - Know if a job is worth your time",
    image: "/images/worthjob/icon-128.png",
    description:
      "Personal AI career filter that answers three questions about any job ad - Can I trust it? Am I a good fit? Is it right for me? - and delivers one clear recommendation. Built as a Chrome extension (Manifest V3 side panel) talking over HTTPS+JWT to a FastAPI backend with Supabase PostgreSQL; AI keys and database credentials never leave the backend. Investigates job advertisements with SSRF-guarded fetching, JSON-LD/text extraction and pasted-description fallback, normalizes them with Gemini and researches employers independently with Tavily, storing evidence with source links. The Trust Engine scores scam risk, ghost-job risk and employer transparency; Candidate Fit and Personal Alignment engines score each job against the user's reviewed CV profile (uploaded privately, redacted before AI processing) and preferences, with unverified requirements shown explicitly. A recommendation engine combines them (40/35/25) behind a trust safety gate into one of five labels with explainability, evidence links and next steps.",
    tags: [
      "Python",
      "FastAPI",
      "Chrome Extension",
      "Manifest V3",
      "Vanilla JS",
      "Gemini API",
      "Tavily",
      "Supabase",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "LLM",
      "Scoring Engine",
      "JWT",
      "SSRF Protection",
      "Privacy",
      "REST API",
      "Docker",
    ],
    classifications: ["Fullstack", "Web", "AI/Data", "Hackathon", "Database", "MCP", "Security"],
    github: "https://github.com/Rouxxel/WorthJob",
    demo: "https://youtu.be/prbQk0heqas",
  },
  {
    title: "Quisby-Rhinestone - Beware of random QR codes",
    image: "/images/quisby_rhinestone/logo.jpg",
    description:
      "Privacy-first QR scanner that never trusts what it reads: nothing is opened, joined, called, paid or installed automatically - every external action requires explicit user confirmation, and payment codes can only ever be copied, never launched. The Flutter app (Android/iOS) decodes and classifies codes entirely on-device (web links, Wi-Fi, contacts, locations, calendar events, payment requests) and runs offline link heuristics (raw IPs, look-alike characters, shorteners, unusual ports), redacting Wi-Fi passwords and token-like parameters until the user reveals them. Web links can optionally be analyzed in a disposable remote Chromium sandbox - only the URL ever leaves the phone - behind a FastAPI control plane with TTL-bound ephemeral Redis state and a Squid egress proxy, returning a screenshot and an evidence-backed risk report that never claims a link is 'safe'. Local-first throughout: no accounts, no cloud scan history, SQLite archive excluded from OS backups, user-controlled retention and RFC 4180 CSV export with formula-injection protection. Licensed under Apache 2.0.",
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
    github: "https://github.com/Rouxxel/quisby_rhinestone",
  },
  {
    title: "Repilot - AI site visit copilot",
    image: "/images/repilot/repilot_logo.png",
    description:
      "Multimodal AI copilot for residential solar, battery, wallbox and heat pump site visits, built at Big Berlin Hack 2026. Given unsorted site photos, a diarized conversation transcript and optional voice notes, it fills complex installation checklists automatically: pixel-first photo sorting into exact slots with a quality gate (glare, blur, finger obstructions), grounded field filling with clickable photo and timestamped transcript citations, confidence scores and deterministic conditional visibility. Zero-hallucination guardrails never guess missing answers or pre-fill signatures; cross-modal conflict detection flags spoken-vs-visual contradictions and domain hazards (asbestos roofs, outdated fuse cabinets, heat pump clearances) with live German regulatory citations (TRGS 519, VDE-AR-N 4100, TA Lärm) via Tavily. Features a hands-free voice copilot (Gradium STT/TTS), mobile field mode with a cellar offline-queue, a two-tier model router (Gemini primary, Nebius failover), FastAPI backend, React 19 frontend and a benchmark suite scoring 100% zero-hallucination rate and 86.3% field accuracy.",
    tags: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Gemini API",
      "Nebius",
      "Gradium",
      "Tavily",
      "ClickHouse",
      "Multimodal AI",
      "Vision-Language Models",
      "Speech-to-Text",
      "Text-to-Speech",
      "LLM",
      "Pydantic",
      "pytest",
      "Docker",
      "REST API",
    ],
    classifications: ["Fullstack", "Web", "AI/Data", "Hackathon", "Industrial", "Mobile"],
    github: "https://github.com/Rouxxel/repilot",
    demo: "https://youtu.be/Z2NvWKmnAnM",
  },
  {
    title: "PocketDesk - Your PC in your pocket",
    image: "/images/pocket_desk/init_logo.jpg",
    description:
      "Personal remote-access system born from a simple itch: not wanting to carry a laptop everywhere. PocketDesk turns an Android phone into a window into a Windows PC - a Windows host companion streams the desktop over WebRTC, a signaling backend brokers the connection without exposing the machine publicly, and the Android client provides host tabs and quick-action buttons for controlling the computer remotely. Security hardening is designed around private-only access (no public exposure) and phone lock, with the WebRTC stack being replaced by a hardened implementation plus legacy fallback. A personal project, kept private by choice - no public release.",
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
  },
  {
    title: "Personal portfolio website",
    image: "/images/logo.jpeg",
    description:
      "The website you are currently on: a responsive portfolio built with React + TypeScript (Vite), Tailwind CSS and shadcn/ui (Radix UI). Uses Framer Motion animations, React Router, TanStack Query and forms with React Hook Form + Zod; tested with Vitest/React Testing Library, linted with ESLint and deployed on Vercel with GitHub Actions security auditing. Supports multiple languages.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "Framer Motion",
      "lucide-react",
      "React Router",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "Vitest",
      "React Testing Library",
      "ESLint",
      "Vercel",
      "Responsive Design",
      "UX/UI Design",
      "HTML5"
    ],
    classifications: ["Frontend", "Web", "Personal"],
    live_demo: "https://per-web-venzer.vercel.app",
    github: "https://github.com/Rouxxel/per_web_venzer",
  },
];

//-------------------------------------------------------------------------
//------------------------SPANISH DESCRIPTIONS-----------------------------
//-------------------------------------------------------------------------
const projectDescriptionsEs: Record<string, string> = {
  "Siemens - High-Frequency Real Time Monitoring System":
    "Este es un proyecto conjunto entre la universidad RWTH Aachen, Weiss spindletechnologies y Siemens. Yo arquitecté, desarrollé, probé y desplegué un backend de monitoreo en tiempo real y alta frecuencia, multihilo y de nivel productivo para un proyecto conjunto con RWTH Aachen y Weiss Spindletechnologies. El sistema en Python admite grandes volúmenes de datos de sensores mediante un message broker, monitorea y analiza el comportamiento de la máquinas, exporta resultados en CSV y gráficos	con Pandas/Matplotlib para análisis post-test. El código fuente y demos no son públicos (propiedad de Siemens).",
  "Langdrill - Educational platform (Stealth startup)":
    "Como desarrollador frontend, trabajé en una plataforma educativa mejorada con IA construida con React+TS en frontend y FastAPI en backend. Incluye acceso por roles para profesores/estudiantes, generación de ejercicios con IA (escritura, lectura, escucha con TTS y conversación con agente de voz/IA), gestión de clases, seguimiento de tareas, analíticas de estudiantes y sistema de plantillas. También estaba conectada a Supabase (PostgreSQL) para autenticación y almacenamiento de datos.",
  "Beeing - The higher version of you":
    "Plataforma de sound healing con IA para afirmaciones personalizadas y meditación guiada: el usuario configura modo, estado de ánimo, voz y paisaje sonoro opcional; un LLM genera el guion, TTS multi-proveedor sintetiza el audio y la reproducción combina guía de respiración, ambientes y check-ins de bienestar post-sesión. Monorepo con frontend Next.js 16/React 19/TypeScript (flujo de sesión con FlowController) y backend FastAPI/Python (Pydantic v2) que orquesta generación Gemini/OpenRouter, TTS ElevenLabs/Soniqo/Deepgram/GPT Audio, STT ElevenLabs y clonación de voz, con Supabase/PostgreSQL (sesiones anónimas diferidas, email/contraseña, Google OAuth, reclamación de sesiones) y Storage para voces y soundscapes. Panel interno de analíticas (React/Vite + FastAPI) para usuarios, sesiones, costes IA/TTS/STT, bienestar, entrada de voz, soundscapes e infraestructura. Pruebas con pytest, Vitest y Playwright; CI/CD y seguridad con GitHub Actions; despliegue en Vercel, Railway y Render.",
  "Simple Chat - AI-powered chatbot app":
    "Aplicación de chatbot que implementa una API de IA y fue construida con cliente móvil Flutter y backend FastAPI en Python desplegado en Render, usando la API Gemini 2.5 Flash y Supabase para autenticación, historial persistente y preferencias de usuario. La app está diseñada para conversar con un chatbot con personalidad configurable y mantener conversaciones más duraderas, aunque el contexto y la memoria a largo plazo siguen siendo un reto.",
  "Envrad - Beware of all of your surroundings":
    "Aplicación Android enfocada en la privacidad, construida con Flutter, que observa pasivamente el entorno inalámbrico cercano: escaneo simultáneo BLE y Bluetooth Classic, descubrimiento de APs Wi-Fi, seguimiento de proximidad basado en RSSI, correlación de identidades entre direcciones MAC aleatorizadas y puntuación de sospecha explicable con alertas de anomalías y posible interferencia; todo completamente en el dispositivo (Drift/SQLite, sin nube ni cuenta). También hay un plan para añadir posiblemente módulos externos con Raspberry Pi por USB-C o Lightning para un espectro más amplio y mejores resultados. Publicado bajo la Envrad Non-Commercial Source License 1.0: código fuente disponible para uso no comercial con atribución obligatoria; el uso comercial requiere un acuerdo escrito aparte.",
  "Lol Coach - Rift Rewind platform for coaching":
    "Dashboard de coaching para League of Legends con frontend en React+TS y backend en FastAPI que se integra con la API de Riot Games para historial de partidas, datos de campeones y analíticas de rendimiento. La web ofrece varias páginas para profundizar en historial, sinergias y predicciones, además de una burbuja flotante para abrir un asistente conversacional con contexto de la página actual y obtener insights más precisos.",
  "TuneTools - Personalized music for your day":
    "Pipeline que convierte contexto diario (noticias, clima, calendario) en canciones personalizadas: un LLM genera especificaciones y letras, el modelo YuE sintetiza audio en RunPod y la API de Gemini crea el arte del álbum para entregar una canción al usuario. El frontend está desplegado en Vercel, el backend en Railway, conectado a Supabase para autenticación y almacenamiento de audios/arte generados.",
  "Fintech CheckAI - Financial Fact checker":
    "Plataforma de verificación de hechos que verifica las afirmaciones realizadas en videos de YouTube contra informes trimestrales oficiales de empresas con almacenamiento versionado inmutable. Construida con frontend React+TS y backend FastAPI, utiliza Tower.dev + Apache Iceberg para almacenamiento de documentos, RunPod para OCR/transcripción de audio, y LangChain + OpenAI para análisis potenciado por IA con puntuación de credibilidad y capacidades de chat de seguimiento.",  
  "Bachelor Thesis (Machine Learning)":
    "Estudio comparativo de modelos de clasificación de ML para detección temprana de diabetes en indicadores de salud BRFSS 2015: pipeline modular en Python con Decision Tree, Logistic Regression, Random Forest y SVM, además de EDA, remuestreo SMOTE, configuración JSON y logging centralizado de resultados.",
  "Emotional Detection Deep Learning model":
    "Proyecto de deep learning para detectar 7 emociones a partir de imágenes faciales en escala de grises usando transfer learning (DenseNet121) y una CNN personalizada, con CLI, interfaz de webcam para pruebas en vivo, dataset FER de Kaggle y optimización opcional con TFLite/TensorRT/ONNX.",
  "Drone sound detection Machine Learning models":
    "Proyecto de ML para detectar y clasificar el perfil sonoro de drones, helicópteros y audio de fondo usando CNN (Tiny y Robust) y ML tradicional (Random Forest, SVM, XGBoost, Gradient Boosting) con características MFCC; el caso de uso objetivo es integrarlo como accesorio en el chaleco antibalas para detección omnidireccional de drones y alerta preventiva para los soldados en el campo.",
  "FFAO - Fluid Flow Around an Object ML models":
    "Repositorio de investigación para flujo 2D incompresible alrededor de un cilindro: pipeline reproducible desde conjuntos de datos CFD por etapas (Zenodo Re ≈ 100 y generación LBM opcional) pasando por importación Zarr/HDF5, figuras de validación CFD y predictores ML que tratan velocidad, presión y vorticidad como campos físicos, no como imágenes genéricas. La Etapa 1 con Hydra ejecuta importación → validación → evaluación baseline → entrenamiento CNN, con ConvLSTM opcional para rollout y experimentos FNO vía `main.py` y el paquete `ffaoml` (FlowDataset, utilidades de física, checkpoints y métricas). Doble licencia: código fuente y documentación bajo Apache License 2.0; datasets, checkpoints de modelos, figuras y demás artefactos de investigación bajo CC BY 4.0 - atribución obligatoria en ambos casos.",
  "Machine Learning Models repository":
    "Recopilación de proyectos de ML: clasificaciones (Iris, cáncer de mama, Titanic, diabetes con Decision Tree, Logistic Regression, KNN, Random Forest y SVM), regresión (beneficio empresarial) y clustering (segmentación de clientes con K-Means y Hierarchical), usando notebooks en Python, scikit-learn y otras librerías relacionadas.",
  "Reusable code snippets in-repository":
    "Originalmente un repositorio de Python con algunos juegos en terminal en scripts; Hoy en día lo uso para almacenar cualquier tipo de snippet de código de cualquier lenguaje que haya usado y que podría ser reutilizado en futuros proyectos. Hay utils, juegos de terminal, juegos con UI, ejemplos de llamadas a APIs, componentes de UI e incluso plantillas de backend completas y desplegables (RESTful, GraphQL y WebSocket). Está en constante crecimiento porque con cada proyecto siempre termino extrayendo algo que podría ser útil en el futuro.",
  "HelpVenz - Logistics and Aid for Venezuela":
    "Plataforma de coordinación de ayuda humanitaria para Venezuela tras el terremoto de junio de 2026. Plataforma móvil-primero, español-primero que funciona con conexión débil: feed unificado de necesidades (rescate, agua, medicinas) y ofertas, registro de personas (desaparecidas/a salvo/fallecidas) buscable por nombre/edad/zona, ofertas/solicitudes de refugio, reporte de edificios afectados con nivel de daño y prioridad de rescate, vista de mapa con clustering y dashboard en vivo. Incluye asistente de IA 'Brújula' (LangChain ReAct sobre MiniMax M3) que consulta la base de datos de HelpVenz y la web (Tavily) con visualización en vivo del uso de herramientas. Sin registro requerido, actualizaciones en tiempo real vía Supabase Realtime, bilingüe (ES/EN), notificaciones Web Push y PWA. Construido con frontend Next.js 16, backend FastAPI, Supabase PostgreSQL (RLS para lecturas públicas, escrituras vía backend para seguridad) y desplegado en Vercel + FastAPI Cloud.",
  "MaxxWatt - Energy Management Platform":
    "Proyecto presentado en Berlin Energy Hackathon 2025: plataforma de monitoreo y gestión BESS con analíticas en tiempo real, detección de anomalías y pronóstico energético para baterias Li-Ion usadas en sistemas de Paneles Solares para manejo y almacenamiento de energía. La arquitectura del sistema y diseño de componentes se modelaron en Draw.io. Backend FastAPI con streaming SSE y dashboard en React (Vite, shadcn-ui, Tailwind).",
  "MAXergy app - Your green planer helper":
    "Planificador de mejoras energéticas del hogar con IA para hogares. Cuenta con un frontend móvil en TanStack Start y un backend en FastAPI con integración de la API Gemini para asesoramiento personalizado. Impulsado por un pipeline de modelado de energía residencial de nivel de producción que simula perfiles de carga BDEW H0, calefacción por grados-día, dimensionamiento fotovoltaico y financiamiento de anualidades en 6 escenarios de mejora. Destaca una investigación rigurosa en la que se evaluaron cuatro modelos de previsión de precios (Constante, Tendencia, ETS, SARIMA) frente a los índices de precios de Destatis (2019-2025).",
  "Nothingness - Unity 2D arcade game":
    "Juego 2D estilo arcade en Unity/C# con movimiento en 8 direcciones, escalado dinámico de dificultad y sistema de buffs/debuffs. Incluye dos tipos de enemigos (asteroides y nave enemigas), varios power-ups y power-downns (escudo, aumento/reducción de velocidad), persistencia de puntuación con serialización JSON y sistema de audio integral con sprites creados desde cero usando software para pixel art.",
  "Pongilike - 2D multiplayer Pong Game":
    "Juego clásico de Pong para dos jugadores en Unity/C# con físicas 2D. Incluye movimiento de pelotas controlado por física (dirección y velocidad aleatorias), colisión con paletas y paredes, sistema automático de puntuación con notificaciones, control de flujo de pausa/reanudar y sistema de sonido con efectos para golpes, rebotes y puntuación. Todos los gráficos y sprites fueron dibujados a mano desde cero.",
  "Atryon Chrome Extension - Your virtual try-on":
    "Extensión de Chrome como probador virtual: permite seleccionar una prenda desde la página o mediante arrastrar y soltar, subir una selfie y generar un resultado de prueba virtual con IA. Tiene interfaz en panel lateral con content script para 'seleccionar desde la página'; backend FastAPI que ejecuta llamados API de FLUX de Black Forest Labs para composición multi-imagen (MIC), con endpoints de sondeo y descarga. Incluye endpoints extra para futuras funciones de Text-To-Image (TTI) e Image Edit With Mask (IDWM).",
  "Prod Watch - Inventory and cashier system":
    "Sistema SaaS multi-arrendatario de inventario y punto de venta para empresas con uno o más almacenes. Construido con frontend React 19 + TanStack Start y backend Spring Boot 3 + Java 17, cuenta con movimientos de stock (/ENTRADA /SALIDA /TRANSFERENCIA /AJUSTE), cajero con carrito multi-almacén, historial de transacciones, log de auditoría y multi-tenancy basado en ecosistema con RBAC. Usa Supabase PostgreSQL con migraciones Flyway y Supabase Auth para autenticación JWT.",
  "Drone battery performance prediction system":
    "Sistema híbrido de física + ML para predecir y optimizar el rendimiento de baterías de drones en entornos fríos. Arquitectura de 4 capas: un pipeline de ingeniería de características extrae 22 features de series temporales (térmicas, eléctricas, de movimiento) de la telemetría bruta; una red LSTM en PyTorch predice el voltaje y la temperatura de la batería en el siguiente paso usando una ventana deslizante; un Modelo de Circuito Equivalente + simulador térmico proporciona una línea base física que la capa ML corrige de forma residual; y un controlador basado en reglas activa la limitación de corriente y el precalentamiento termodinámico según las predicciones. Verificado con una suite de tests de propiedades con Hypothesis que cubre física, estados del modelo, transformaciones de datos y límites del controlador.",
  "CorpuScan - Financial document summarization":
    "Colaboré en un proyecto para el Big Berlin Hack: CorpuScan convierte documentos financieros densos en breves briefings ejecutivos en video y proporciona investigación de auditoría potenciada por IA. Los usuarios suben un PDF, pegan una URL o escriben una query para generación de video; o suben documentos financieros (CSV, TXT, XLSX, PDF, DOCX) para investigación de fraude. El pipeline multi-agente (Gemini 2.5 Pro, OpenAI) extrae datos financieros clave, redacta guiones, genera narración con ElevenLabs TTS, renderiza gráficos en movimiento con Hera API, y realiza análisis de grafos de documentos basado en DFS con detección de discrepancias entre archivos y hallazgos respaldados por evidencia.",
  "Companion Sonion - VSCode extension":
    "Extensión de VS Code y aplicación de escritorio Electron independiente que añade compañeros animados a tu espacio de trabajo. La extensión de VS Code ofrece modos de renderizado Panel y Explorer con movimiento arrastrar-y-soltar, redimensionamiento con rueda del ratón, activos personalizados (GIF/PNG/WebM), guardar/cargar perfiles, importar/exportar y estado persistente. La aplicación independiente proporciona ventanas sin marco transparentes que se mantienen encima de otras aplicaciones con integración a la bandeja del sistema, atajos de teclado y caché de activos. Creado por diversión y personalización. Publicado bajo la Polyform Noncommercial License 1.0.0: gratuito para uso personal, de investigación, educativo y sin ánimo de lucro con atribución; el uso comercial requiere permiso escrito aparte.",
  "CTAS - Configurable Token Authentication System":
    "Servicio de autenticación independiente y auto-alojado escrito en Rust que desacopla la autenticación de tu aplicación. Emite tokens de acceso JWT de corta duración firmados con Ed25519 y refresh tokens opacos con familias de sesión, de modo que reutilizar un refresh token revoca toda la familia; soporta logout y logout-all con persistencia opcional en SQLite que sobrevive a reinicios. Los servicios API validan tokens localmente mediante un middleware listo para usar (guardas de Capa 1) usando el endpoint JWKS publicado - sin base de datos ni llamadas al servidor de auth por cada petición. Organizado como un workspace de Cargo (auth-core, auth-server, auth-middleware, CLI authd, example-api), configurado completamente mediante archivos JSON con overrides por variables de entorno, e incluye Docker Compose, guías de despliegue en Render/Railway, una colección de Postman y una especificación normativa del protocolo. Publicado bajo la licencia CTAS License 1.0: código fuente disponible para uso no comercial con atribución obligatoria; el uso comercial requiere un acuerdo aparte.",
  "Monitor bar - Your resource device monitoring tool":
    "Monorepo de barra de monitorización multiplataforma (Windows primero): app de escritorio MonitorBar ligera en WPF/.NET 10 con MVVM e inyección de dependencias en capas App, Core, UI, Platform e Infrastructure. Barra acoplable a los bordes y bandeja del sistema que consulta CPU, memoria, GPU/VRAM, disco, red y batería con APIs Win32 y contadores de rendimiento (sin sensores de terceros en v1), reservando espacio con la API appbar. Ajustes de temas (colores personalizados), varios monitores, opacidad, inicio con Windows y diagnósticos; 98 tests automatizados y CI en GitHub Actions (windows-latest). Puertos Linux e iOS planificados.",
  "Cogmerge - Collaboration developer tool":
    "Cogmerge preserva el 'por qué' detrás de las decisiones de código en un equipo - alternativas rechazadas, omisiones deliberadas y restricciones críticas que desaparecen cuando se cierra una conversación con el agente. A diferencia de Git, que indexa lo que existe, indexa el razonamiento por superficie de código (ruta:símbolo) vía Cognee y Qdrant. SEAL captura la intención de ramas terminadas mediante subagentes; CHECK recupera registros coincidentes antes de los merges y bloquea contradicciones con el razonamiento original del autor. Instalación con Python stdlib sin dependencias en cualquier repo, compatible con Claude Code, Cursor y Codex mediante agent skills y AGENTS.md - sin daemon CLI ni servidor MCP. Comando slash opcional en Slack para consultar la memoria del equipo sin salir del chat.",
  "Ranting Chant - Housing middleman platform":
    "Plataforma full-stack de operaciones inmobiliarias con diseño Frutiger Aero. Los inquilinos reportan incidencias de vivienda y mantenimiento mediante chat en lenguaje natural con entrada de voz opcional; Google Gemini clasifica solicitudes por tipo, urgencia, sentimiento y escalamiento. Gerentes y propietarios usan dashboards por rol para filtrar, aprobar y resolver solicitudes, coordinar proveedores y enviar notificaciones por email/SMS con Resend y Twilio; posee transcripción y text-to-speech de ElevenLabs y Gradium. Incorpora un esquema de base de datos PostgreSQL listo para producción con relaciones normalizadas (unidades, historial de estados/asignaciones), políticas de seguridad a nivel de fila (RLS) y mapeo de cuentas de usuario para la integración con Supabase Auth.",
  "VERITAS protocol PPAVI - Privacy first":
    "Infraestructura de Verificación de Edad que Preserva la Privacidad (PPAVI) - implementación de referencia v1 del protocolo VERITAS. MVP monorepo con frontend React + TanStack Start (capa de presentación no confiable en Cloudflare Workers), API REST pública ASP.NET Core 8 (ingesta multipart de documentos, orquestación, entrega única de clave privada), núcleo criptográfico Rust gRPC (claves Ed25519, PseudoID con alcance de emisor, firma de credenciales) y Supabase/PostgreSQL solo para metadatos públicos de credenciales. Invariante de privacidad central: verificar la identidad una vez, descartar el documento, conservar solo la prueba criptográfica, sin PII, salida OCR ni claves privadas almacenadas en el servidor; el frontend nunca analiza documentos ni realiza criptografía. El pipeline completo de registro está conectado y es testeable end-to-end localmente con documentos sintéticos; la extracción de IDs gubernamentales reales y la custodia de claves/HMAC de producción quedan pendientes. Publicado bajo la VERITAS PPAVI Source License 1.0 (atribución y uso no comercial): código fuente disponible para uso personal, académico y sin ánimo de lucro con atribución obligatoria; el uso comercial requiere permiso previo por escrito.",
  "F1 penalty predictor - Anticipate stewards":
    "Pipeline de investigación para analizar decisiones de los comisarios de Fórmula 1 desde dos enfoques complementarios: un modelo supervisado XGBoost (V1/V2) que aprende cómo los comisarios de la FIA asignan realmente la severidad de las penalizaciones, y un motor de reglas normativas determinista que codifica una interpretación documentada del reglamento. Un pipeline de dataset ingiere PDFs de decisiones de la FIA (2019 + 2025), enriquece incidentes con telemetría de Ergast y FastF1, y produce filas por piloto etiquetadas para predicción de 3 clases (sin penalización / menor / mayor). V1 alcanza macro-F1 de validación 0.402 (entrenamiento 2019, validación 2025); el motor normativo genera informes de desviación donde el arbitraje real diverge de la línea base basada en reglas (52.6% de acuerdo global, 79.8% excluyendo filas de revisión manual). Incluye estudios de ablación, especificaciones de features sin fuga de datos y herramientas ML con pytest; las temporadas 2020–2024 y splits de test reservados siguen en el roadmap.",
  "DreamGuard - Robot action safety middleware":
    "Middleware de seguridad fail-closed para los action chunks del modelo de robot Dream-1: Dream-1 decide lo que un robot bimanual YAM debería hacer, DreamGuard valida independientemente cada chunk de acción antes de que llegue al simulador o controlador, bloquea acciones inseguras o no verificables y explica cada decisión. Una acción bloqueada nunca se ejecuta: el robot mantiene su última pose aprobada y la ejecución se detiene tras bloqueos repetidos. Las comprobaciones cubren límites de posición articular, paso por fila y velocidad, rangos de gripper con clamping, validación de valores finitos y, opcionalmente, restricciones de workspace y separación de efectores finales mediante cinemática directa, con findings estructurados y un risk score por informe. Verificado contra salida real de Dream-1 (61 llamadas de inferencia de pago: en una ejecución de 20 llamadas, 11 chunks aprobados y 9 bloqueados - todas violaciones reales de límites articulares, cero falsos rechazos). Incluye un simulador local MuJoCo de YAM bimanual con cámaras, replay offline de sesiones grabadas, un backend FastAPI y un dashboard React que transmite eventos de seguridad en vivo.",
  "WorthJob - Know if a job is worth your time":
    "Filtro personal de carrera con IA que responde tres preguntas sobre cualquier oferta de trabajo - ¿Puedo confiar en ella? ¿Encajo bien? ¿Es adecuada para mí? - y ofrece una recomendación clara. Construido como extensión de Chrome (panel lateral Manifest V3) que habla por HTTPS+JWT con un backend FastAPI y Supabase PostgreSQL; las claves de IA y las credenciales de base de datos nunca salen del backend. Investiga anuncios de empleo con fetching protegido contra SSRF, extracción JSON-LD/texto y fallback de descripción pegada, los normaliza con Gemini e investiga empleadores de forma independiente con Tavily, almacenando evidencia con enlaces a las fuentes. El Trust Engine puntúa el riesgo de estafa, el riesgo de ghost-job y la transparencia del empleador; los motores Candidate Fit y Personal Alignment puntúan cada oferta contra el perfil de CV revisado del usuario (subido de forma privada, anonimizado antes del procesamiento con IA) y sus preferencias, mostrando los requisitos no verificados explícitamente. Un motor de recomendación los combina (40/35/25) tras una puerta de seguridad de confianza en una de cinco etiquetas con explicabilidad, enlaces de evidencia y próximos pasos.",
  "Repilot - AI site visit copilot":
    "Copiloto de IA multimodal para visitas técnicas de instalaciones residenciales de solar, baterías, wallbox y bombas de calor, construido en el Big Berlin Hack 2026. A partir de fotos sin ordenar, una transcripción diarizada de la conversación y notas de voz opcionales, rellena checklists complejos de instalación automáticamente: ordenación de fotos pixel-first en slots exactos con quality gate (reflejos, desenfoque, dedos obstruyendo), rellenado de campos con citas clicables de fotos y transcripción con timestamp, scores de confianza y visibilidad condicional determinista. Los guardrails de cero-alucinación nunca inventan respuestas ausentes ni pre-rellenan firmas; la detección de conflictos cross-modal señala contradicciones entre lo hablado y lo visual y peligros de dominio (techos de amianto, armarios de fusibles antiguos, distancias de bombas de calor) con citas regulatorias alemanas en vivo (TRGS 519, VDE-AR-N 4100, TA Lärm) vía Tavily. Incluye un copiloto de voz manos libres (Gradium STT/TTS), modo de campo móvil con cola offline para sótanos, un router de modelos de dos niveles (Gemini primario, failover a Nebius), backend FastAPI, frontend React 19 y una suite de benchmarks con 100% de tasa de cero-alucinación y 86,3% de precisión de campos.",
  "PocketDesk - Your PC in your pocket":
    "Sistema personal de acceso remoto nacido de una simple molestia: no querer llevar el portátil a todas partes. PocketDesk convierte un teléfono Android en una ventana a un PC Windows: un host companion de Windows transmite el escritorio por WebRTC, un backend de señalización negocia la conexión sin exponer la máquina públicamente, y el cliente Android ofrece pestañas de host y botones de acción rápida para controlar el ordenador remotamente. El hardening de seguridad está diseñado en torno a acceso privado únicamente (sin exposición pública) y bloqueo del teléfono, con el stack WebRTC siendo reemplazado por una implementación endurecida más fallback legacy. Un proyecto personal, mantenido privado por elección - sin lanzamiento público.",
  "Quisby-Rhinestone - Beware of random QR codes":
    "Escáner de QR privacy-first que nunca confía en lo que lee: nada se abre, une, llama, paga o instala automáticamente - cada acción externa requiere confirmación explícita del usuario, y los códigos de pago solo pueden copiarse, nunca lanzarse. La app Flutter (Android/iOS) decodifica y clasifica los códigos completamente en el dispositivo (enlaces web, Wi-Fi, contactos, ubicaciones, eventos de calendario, solicitudes de pago) y ejecuta heurísticas de enlaces offline (IPs crudas, caracteres look-alike, acortadores, puertos inusuales), ocultando contraseñas Wi-Fi y parámetros tipo token hasta que el usuario los revela. Los enlaces web pueden analizarse opcionalmente en un sandbox remoto desechable de Chromium - solo la URL sale del teléfono - tras un control plane FastAPI con estado efímero de Redis limitado por TTL y un proxy de egress Squid, devolviendo una captura de pantalla y un informe de riesgo respaldado por evidencia que nunca afirma que un enlace es 'seguro'. Local-first en todo: sin cuentas, sin historial en la nube, archivo SQLite excluido de los backups del sistema operativo, retención controlada por el usuario y exportación CSV RFC 4180 con protección contra inyección de fórmulas. Licenciado bajo Apache 2.0.",
  "Personal portfolio website":
    "El sitio web en el que estás ahora: portafolio responsivo construido con React + TypeScript (Vite), Tailwind CSS y shadcn/ui (Radix UI). Usa animaciones con Framer Motion, React Router, TanStack Query y formularios con React Hook Form + Zod; probado con Vitest/React Testing Library, linting con ESLint y desplegado en Vercel con auditorías de seguridad en GitHub Actions. Tiene soporte para varios lenguajes",
};

//-------------------------------------------------------------------------
//------------------------FRENCH DESCRIPTIONS------------------------------
//-------------------------------------------------------------------------
const projectDescriptionsFr: Record<string, string> = {
  "Siemens - High-Frequency Real Time Monitoring System":
    "Ce un projet conjoint entre RWTH Aachen université, Weiss Spindletechnologies et Siemens. J’ai architecturé, développé, testé et déployé un backend de surveillance a temps réel et haute fréquence, multithread et de niveau production. Le système Python ingère de grands volumes de données de capteurs via un message broker, surveille et analyse le comportement des machines, et exporte des résultats en CSV et graphiques avec Pandas/Matplotlib pour analyse post-test. Le code source et les démonstrations sont pas publics (propriété de Siemens).",
  "Langdrill - Educational platform (Stealth startup)":
    "En tant que développeur frontend, j’ai travaillé sur une plateforme éducative améliorée par IA, construite avec React+TS pour le frontend et FastAPI pour le backend. Elle inclut un accès par rôle pour enseignants/étudiants, génération d’exercices IA (écriture, lecture, écoute avec TTS et conversation avec agent IA/voix), gestion de classes, suivi des devoirs, analyses des étudiants et système de templates. Elle était également connectée à Supabase (PostgreSQL) pour l’authentification et le stockage des données.",
  "Beeing - The higher version of you":
    "Plateforme de sound healing alimentée par l’IA pour affirmations personnalisées et méditation guidée : l’utilisateur configure mode, ressenti, voix et soundscape optionnel ; un LLM génère le script, un TTS multi-fournisseurs synthétise l’audio et la lecture combine guidance respiratoire, ambiances et check-ins bien-être post-session. Monorepo avec frontend Next.js 16/React 19/TypeScript (parcours FlowController) et backend FastAPI/Python (Pydantic v2) orchestrant Gemini/OpenRouter, TTS ElevenLabs/Soniqo/Deepgram/GPT Audio, STT ElevenLabs et clonage vocal, avec Supabase/PostgreSQL (sessions anonymes différées, email/mot de passe, Google OAuth, revendication de session) et Storage pour voix et soundscapes. Tableau de bord analytique interne (React/Vite + FastAPI) pour utilisateurs, sessions, coûts IA/TTS/STT, bien-être, saisie vocale, soundscapes et infrastructure. Tests pytest, Vitest et Playwright ; CI/CD et sécurité via GitHub Actions ; déploiement sur Vercel, Railway et Render.",
  "Simple Chat - AI-powered chatbot app":
    "Application de chatbot alimentée par une API IA, construite avec un client mobile Flutter et un backend FastAPI en Python déployé sur Render, utilisant l’API Gemini 2.5 Flash et Supabase pour l’authentification, l’historique persistant et les préférences utilisateur. L’application permet de converser avec un chatbot à personnalité configurable et de maintenir des conversations relativement longues, bien que le contexte et la mémoire à long terme restent un défi.",
  "Envrad - Beware of all of your surroundings":
    "Application Android axée sur la confidentialité, construite avec Flutter, qui observe passivement l'environnement sans fil à proximité : scan BLE et Bluetooth Classic simultanés, découverte de points d'accès Wi-Fi, suivi de proximité basé sur le RSSI, corrélation d'identités entre adresses MAC randomisées et score de suspicion explicable avec alertes d'anomalies et d'interférence possible; le tout entièrement sur l'appareil (Drift/SQLite, sans cloud ni compte). Il est également prévu d'ajouter éventuellement des modules externes Raspberry Pi via USB-C ou Lightning pour une couverture spectrale plus large et de meilleurs résultats. Publié sous la Envrad Non-Commercial Source License 1.0 : code source disponible pour un usage non commercial avec attribution obligatoire ; tout usage commercial nécessite un accord écrit séparé.",
  "Lol Coach - Rift Rewind platform for coaching":
    "Tableau de bord de coaching pour League of Legends avec frontend en React+TS et backend FastAPI intégré à l’API Riot Games pour l’historique des matchs, les données des champions et les analyses de performance. Le site propose plusieurs pages pour explorer l’historique, les synergies et les prédictions, avec une bulle flottante ouvrant un assistant conversationnel contextualisé pour obtenir des insights précis.",
  "TuneTools - Personalized music for your day":
    "Pipeline transformant le contexte quotidien (actualités, météo, calendrier) en chansons personnalisées : un LLM génère les spécifications et les paroles, le modèle YuE synthétise l’audio sur RunPod, et l’API Gemini crée la pochette de l’album pour livrer la chanson à l’utilisateur. Le frontend est déployé sur Vercel, le backend sur Railway, connecté à Supabase pour l’authentification et le stockage des fichiers audio et images générés.",
  "Fintech CheckAI - Financial Fact checker":
    "Plateforme de vérification des faits qui vérifie les affirmations faites dans les vidéos YouTube par rapport aux rapports trimestriels officiels des entreprises avec un stockage versionné immuable. Construite avec un frontend React+TS et un backend FastAPI, elle utilise Tower.dev + Apache Iceberg pour le stockage de documents, RunPod pour l'OCR/transcription audio, et LangChain + OpenAI pour l'analyse alimentée par l'IA avec notation de crédibilité et capacités de chat de suivi.",
  "Bachelor Thesis (Machine Learning)":
    "Étude comparative de modèles de classification ML pour la détection précoce du diabète sur les indicateurs de santé BRFSS 2015 : pipeline Python modulaire avec Decision Tree, Logistic Regression, Random Forest et SVM, plus EDA, suréchantillonnage SMOTE, configuration JSON et journalisation centralisée des résultats.",
  "Emotional Detection Deep Learning model":
    "Projet de deep learning pour détecter 7 émotions à partir d’images faciales en niveaux de gris, utilisant transfer learning (DenseNet121) et un CNN personnalisé, avec CLI, interface webcam pour tests en direct, dataset FER de Kaggle, et optimisation optionnelle TFLite/TensorRT/ONNX.",
  "Drone sound detection Machine Learning models":
    "Projet ML pour détecter et classifier le profil sonore de drones, hélicoptères et sons de fond en utilisant CNN (Tiny et Robust) et ML traditionnel (Random Forest, SVM, XGBoost, Gradient Boosting) avec caractéristiques MFCC; cas d’usage cible : intégrer le système comme accessoire sur un gilet pare-balles pour détection omnidirectionnelle de drones et alertes préventives pour les soldats sur le terrain.",
  "FFAO - Fluid Flow Around an Object ML models":
    "Codebase de recherche pour l’écoulement 2D incompressible autour d’un cylindre : pipeline reproductible depuis des jeux de données CFD par étapes (Zenodo Re ≈ 100 et génération LBM optionnelle), import Zarr/HDF5, figures de validation CFD et prédicteurs ML qui traitent vitesse, pression et vorticité comme champs physiques plutôt que comme images génériques. L’étape 1 pilotée par Hydra enchaîne import → validation → évaluation de référence → entraînement CNN, avec ConvLSTM optionnel pour le rollout et expériences FNO via `main.py` et le package `ffaoml` (FlowDataset, aides physique, checkpoints, métriques). Double licence : code source et documentation sous Apache License 2.0 ; jeux de données, checkpoints de modèles, figures et autres artefacts de recherche sous CC BY 4.0 - attribution obligatoire dans les deux cas.",
  "Machine Learning Models repository":
    "Portfolio de projets ML : classifications (Iris, cancer du sein, Titanic, diabète avec Decision Tree, Logistic Regression, KNN, Random Forest, SVM), régressions (profits d’entreprise) et clustering (segmentation clients avec K-Means et Hierarchical), utilisant des notebooks Python, scikit-learn et autres librairies associées.",
  "Reusable code snippets in-repository":
    "À l’origine un repo de code Python avec quelques jeux de terminal écrits dans des scripts; Aujourd’hui je l’utilise pour stocker tout type de snippet de code de n’importe quel langage que j’ai utilisé et qui pourrait être réutilisé dans de futurs projets. Il contient des utils, des jeux de terminal, des jeux avec UI, des exemples d’appels API, des composants UI et même des templates backend complets et déployables (RESTful, GraphQL et WebSocket). Il est en constante évolution car à chaque projet j’y extrais toujours quelque chose qui pourrait être utile à l’avenir.",
  "HelpVenz - Logistics and Aid for Venezuela":
    "Plateforme de coordination d'aide humanitaire pour le Venezuela après le séisme de juin 2026. Plateforme mobile-first, espagnol-first qui fonctionne avec connexion faible : feed unifié de besoins (secours, eau, médicaments) et offres, registre de personnes (disparues/saines/décédées) searchable par nom/âge/zone, offres/demandes de refuge, signalement de bâtiments affectés avec niveau de dégâts et priorité de secours, vue de carte avec clustering et dashboard en temps réel. Inclut assistant IA 'Brújula' (LangChain ReAct sur MiniMax M3) qui interroge la base de données HelpVenz et le web (Tavily) avec visualisation en temps réel de l'utilisation des outils. Sans inscription requise, mises à jour en temps réel via Supabase Realtime, bilingue (ES/EN), notifications Web Push et PWA. Construit avec frontend Next.js 16, backend FastAPI, Supabase PostgreSQL (RLS pour lectures publiques, écritures via backend pour sécurité) et déployé sur Vercel + FastAPI Cloud.",
  "MaxxWatt - Energy Management Platform":
    "Projet présenté au Berlin Energy Hackathon 2025 : plateforme de monitoring et gestion BESS avec analytics temps réel, détection d’anomalies et prévisions énergétiques pour batteries Li-Ion utilisées dans des systèmes de panneaux solaires. Architecture système et design des composants modélisés sur Draw.io. Backend FastAPI avec streaming SSE et dashboard React (Vite, shadcn-ui, Tailwind).",
  "MAXergy app - Your green planer helper":
    "Planificateur de rénovation énergétique résidentielle alimenté par l'IA pour les ménages. Comprend un frontend mobile sous TanStack Start et un backend FastAPI intégré à l'API Gemini pour des conseils personnalisés. Propulsé par un pipeline de modélisation énergétique résidentielle de niveau production qui simule les profils de charge BDEW H0, le chauffage par degrés-jours, le dimensionnement photovoltaïque et le financement par annuités à travers 6 scénarios d'évolution. Met en valeur une recherche rigoureuse où quatre modèles de prévision des prix (Constant, Tendance, ETS, SARIMA) ont été testés par rapport aux indices de Destatis (2019-2025).",
  "Nothingness - Unity 2D arcade game":
    "Jeu arcade 2D Unity/C# avec mouvement sur 8 directions, scaling dynamique de la difficulté et système de buffs/debuffs. Comprend deux types d’ennemis (astéroïdes et vaisseau spatial ennemi), plusieurs power-ups et power-downs (bouclier, augmentation/diminution de vitesse, augmentation/diminution de la vie), persistance du meilleur score via sérialisation JSON et système audio complet avec sprites faits maison avec pixel art software.",
  "Pongilike - 2D multiplayer Pong Game":
    "Jeu de Pong classique à deux joueurs créé avec Unity/C# et son système de physique 2D. Inclut un mouvement de balle contrôlé par la physique avec direction et vitesse aléatoires, détection de collision avec les palettes et les murs, système de score automatique avec mises à jour UI en temps réel et notifications de points, contrôle de flux pour pause/relance, et un système audio complet avec effets sonores pour les impacts, les rebonds et le score. Tous les graphiques et sprites ont été dessinés à la main.",
  "Atryon Chrome Extension - Your virtual try-on":
    "Extension Chrome de try-on virtuel : permet de sélectionner un vêtement depuis la page ou par glisser-déposer, ajouter un selfie et obtenir un résultat IA. UI en panneau latéral avec content script pour « sélectionner depuis la page »; backend FastAPI exécutant l’API FLUX de Black Forest Labs pour composition multi-images (MIC), avec endpoints de polling et téléchargement. Endpoints supplémentaires pour futures fonctionnalités Text-To-Image (TTI) et Image Edit With Mask (IDWM).",
  "Prod Watch - Inventory and cashier system":
    "Système SaaS multi-tenancy d'inventaire et de point de vente pour entreprises avec un ou plusieurs entrepôts. Construit avec frontend React 19 + TanStack Start et backend Spring Boot 3 + Java 17, il comporte des mouvements de stock (/ENTRÉE /SORTIE /TRANSFERT /AJUSTEMENT), caisse avec panier multi-entrepôt, historique de transactions, log d'audit et multi-tenancy basé sur écosystème avec RBAC. Utilise Supabase PostgreSQL avec migrations Flyway et Supabase Auth pour authentification JWT.",  
  "Drone battery performance prediction system":
    "Système hybride physique + ML pour prédire et optimiser les performances des batteries de drones dans des environnements froids. Architecture en 4 couches : un pipeline d’ingénierie des caractéristiques extrait 22 features de séries temporelles (thermiques, électriques, de mouvement) depuis la télémétrie brute ; un réseau LSTM PyTorch prédit la tension et la température de la batterie à l’étape suivante via une fenêtre glissante ; un Modèle de Circuit Équivalent + simulateur thermique fournit une baseline physique que la couche ML corrige de façon résiduelle ; et un contrôleur à base de règles déclenche la limitation de courant et le préchauffage thermodynamique selon les prédictions. Vérifié avec une suite de tests de propriétés Hypothesis couvrant la physique, les états du modèle, les transformations de données et les limites du contrôleur.",
  "CorpuScan - Financial document summarization":
    "J'ai collaboré à un projet pour le Big Berlin Hack: CorpuScan transforme des documents financiers denses en courtes vidéos de briefing exécutif et fournit une investigation d'audit alimentée par l'IA. Les utilisateurs téléchargent un PDF, collent une URL ou saisissent une requête pour la génération de vidéo; ou téléchargent des documents financiers (CSV, TXT, XLSX, PDF, DOCX) pour l'investigation de fraude. Le pipeline multi-agents (Gemini 2.5 Pro, OpenAI) extrait les données financières clés, rédige des scripts, génère la narration via ElevenLabs TTS, rend les motion graphics avec l'API Hera, et effectue une analyse de graphes de documents basée sur DFS avec détection de discrepancies inter-fichiers et résultats soutenus par des preuves.",
  "Companion Sonion - VSCode extension":
    "Extension VS Code et application de bureau Electron autonome qui ajoute des compagnons animés à votre espace de travail. L'extension VS Code offre des modes de rendu Panel et Explorer avec mouvement glisser-déposer, redimensionnement à la molette, actifs personnalisés (GIF/PNG/WebM), sauvegarde/chargement de profils, import/export et état persistant. L'application autonome fournit des fenêtres transparentes sans cadre qui restent au-dessus des autres applications avec intégration à la barre d'état système, raccourcis clavier et cache d'actifs. Créé pour le plaisir et la personnalisation. Publié sous la Polyform Noncommercial License 1.0.0 : gratuit pour un usage personnel, de recherche, éducatif et à but non lucratif avec attribution ; tout usage commercial nécessite une autorisation écrite séparée.",
  "CTAS - Configurable Token Authentication System":
    "Service d'authentification autonome et auto-hébergé écrit en Rust qui découple l'authentification de votre application. Émet des jetons d'accès JWT de courte durée signés en Ed25519 et des refresh tokens opaques avec familles de session : la réutilisation d'un refresh token révoque toute la famille ; prend en charge logout et logout-all avec persistance SQLite optionnelle qui survit aux redémarrages. Les services API valident les jetons localement via un middleware prêt à l'emploi (gardes de Couche 1) grâce à l'endpoint JWKS publié - sans base de données ni appel au serveur d'auth à chaque requête. Organisé en workspace Cargo (auth-core, auth-server, auth-middleware, CLI authd, example-api), entièrement piloté par des fichiers de configuration JSON avec surcharges par variables d'environnement, et livré avec Docker Compose, des guides de déploiement Render/Railway, une collection Postman et une spécification normative du protocole. Publié sous la licence CTAS License 1.0 : code source disponible pour un usage non commercial avec attribution obligatoire ; tout usage commercial nécessite un accord séparé.",
  "Monitor bar - Your resource device monitoring tool":
    "Monorepo de barre de monitoring multiplateforme (Windows en premier) : application bureau MonitorBar légère en WPF/.NET 10 avec MVVM et injection de dépendances (App, Core, UI, Platform, Infrastructure). Barre ancrable sur les bords et icône de zone de notification pour CPU, mémoire, GPU/VRAM, disque, réseau et batterie via Win32 et compteurs de performance (pas de capteurs tiers en v1), réservation d’écran via l’API appbar. Réglages : thèmes, couleurs personnalisées, multi-écrans, opacité, démarrage avec Windows, diagnostics ; 98 tests automatisés et CI GitHub Actions (windows-latest). Ports Linux et iOS prévus.",
  "Cogmerge - Collaboration developer tool":
    "Cogmerge préserve le « pourquoi » des décisions de code au sein d'une équipe - alternatives rejetées, omissions délibérées et contraintes critiques qui disparaissent quand une conversation agent se ferme. Contrairement à Git, qui indexe ce qui existe, il indexe le raisonnement par surface de code (chemin:symbole) via Cognee et Qdrant. SEAL capture l'intention des branches terminées via des sous-agents ; CHECK récupère les enregistrements correspondants avant les merges et bloque les contradictions avec le raisonnement original de l'auteur. Installation Python stdlib sans dépendances dans n'importe quel repo, compatible avec Claude Code, Cursor et Codex via agent skills et AGENTS.md - pas de daemon CLI ni de serveur MCP. Commande slash Slack optionnelle pour interroger la mémoire d'équipe sans quitter le chat.",
  "Ranting Chant - Housing middleman platform":
    "Plateforme full-stack d'opérations immobilières avec un design Frutiger Aero. Les locataires signalent des problèmes de logement et de maintenance via un chat en langage naturel avec saisie vocale optionnelle ; Google Gemini classe les demandes par type, urgence, sentiment et escalade. Gestionnaires et propriétaires utilisent des tableaux de bord par rôle pour filtrer, approuver et résoudre les demandes, coordonner les prestataires et déclencher des notifications email/SMS via Resend et Twilio, avec transcription et synthèse vocale ElevenLabs et Gradium. Intègre un schéma de base de données PostgreSQL prêt pour la production avec des relations normalisées (unités, historique des statuts/affectations), des politiques de sécurité au niveau des lignes (RLS) et un mappage des comptes utilisateurs pour l'intégration de Supabase Auth.",
  "VERITAS protocol PPAVI - Privacy first":
    "Infrastructure de Vérification d'Âge Préservant la Confidentialité (PPAVI) - implémentation de référence v1 du protocole VERITAS. MVP monorepo avec frontend React + TanStack Start (couche de présentation non fiable sur Cloudflare Workers), API REST publique ASP.NET Core 8 (prise en charge multipart de documents, orchestration, livraison unique de clé privée), cœur cryptographique Rust gRPC (clés Ed25519, PseudoID à portée émetteur, signature de credentials) et Supabase/PostgreSQL pour les métadonnées publiques uniquement. Invariant de confidentialité central : vérifier l'identité une fois, supprimer le document, ne conserver que la preuve cryptographique, pas de PII, sortie OCR ni clés privées stockées côté serveur ; le frontend n'analyse jamais les documents ni effectue de cryptographie. Le pipeline d'enregistrement complet est câblé et testable end-to-end localement avec des documents synthétiques ; l'extraction d'IDs gouvernementaux réels et la garde de clés/HMAC de production restent à implémenter. Publié sous la VERITAS PPAVI Source License 1.0 (attribution et usage non commercial) : code source disponible pour un usage personnel, académique et à but non lucratif avec attribution obligatoire ; tout usage commercial nécessite une autorisation écrite préalable.",
  "F1 penalty predictor - Anticipate stewards":
    "Pipeline de recherche pour analyser les décisions des commissaires de Formule 1 sous deux angles complémentaires : un modèle supervisé XGBoost (V1/V2) qui apprend comment les stewards de la FIA attribuent réellement la sévérité des pénalités, et un moteur de règles normatives déterministe codifiant une interprétation documentée du règlement. Un pipeline de dataset ingère les PDF de décisions FIA (2019 + 2025), enrichit les incidents avec la télémétrie Ergast et FastF1, et produit des lignes par pilote étiquetées pour une prédiction à 3 classes (aucune pénalité / mineure / majeure). V1 atteint un macro-F1 de validation de 0.402 (entraînement 2019, validation 2025) ; le moteur normatif génère des rapports d'écart là où l'arbitrage réel diverge de la baseline basée sur les règles (52.6 % d'accord global, 79.8 % hors lignes en révision manuelle). Comprend des ablations, des spécifications de features sans fuite de données et des outils ML couverts par pytest; saisons 2020–2024 et splits de test retenus restent sur la feuille de route.",
  "DreamGuard - Robot action safety middleware":
    "Middleware de sécurité fail-closed pour les action chunks du modèle de robot Dream-1 : Dream-1 décide ce qu'un robot bimanuel YAM doit faire, DreamGuard valide indépendamment chaque chunk d'action avant qu'il n'atteigne le simulateur ou le contrôleur, bloque les actions dangereuses ou non vérifiables et explique chaque décision. Une action bloquée n'est jamais exécutée : le robot conserve sa dernière pose approuvée et l'exécution s'arrête après des blocages répétés. Les vérifications couvrent les limites de position articulaire, de pas par ligne et de vitesse, les plages de gripper avec clamping, la validation de valeurs finies et, en option, les contraintes de workspace et de séparation des effecteurs finaux via cinématique directe, avec des findings structurés et un risk score par rapport. Vérifié contre la sortie réelle de Dream-1 (61 appels d'inférence payants : sur une exécution de 20 appels, 11 chunks approuvés et 9 bloqués - toutes de véritables violations de limites articulaires, zéro faux rejet). Livré avec un simulateur local MuJoCo YAM bimanuel avec caméras, replay offline des sessions enregistrées, un backend FastAPI et un dashboard React diffusant les événements de sécurité en direct.",
  "WorthJob - Know if a job is worth your time":
    "Filtre de carrière IA personnel qui répond à trois questions sur toute offre d'emploi - Puis-je lui faire confiance ? Suis-je un bon profil ? Est-ce fait pour moi ? - et fournit une recommandation claire. Construit comme une extension Chrome (panneau latéral Manifest V3) communiquant en HTTPS+JWT avec un backend FastAPI et Supabase PostgreSQL ; les clés IA et les identifiants de base de données ne quittent jamais le backend. Il examine les annonces avec du fetching protégé contre les SSRF, extraction JSON-LD/texte et repli sur description collée, les normalise avec Gemini et recherche les employeurs indépendamment avec Tavily, en stockant les preuves avec leurs liens sources. Le Trust Engine score le risque d'arnaque, le risque d'offre fantôme et la transparence de l'employeur ; les moteurs Candidate Fit et Personal Alignment évaluent chaque offre par rapport au profil de CV vérifié de l'utilisateur (téléversé en privé, anonymisé avant tout traitement IA) et à ses préférences, en affichant explicitement les exigences non vérifiées. Un moteur de recommandation les combine (40/35/25) derrière une barrière de confiance en l'un de cinq labels avec explicabilité, liens de preuves et prochaines étapes.",
  "Repilot - AI site visit copilot":
    "Copilote IA multimodal pour les visites techniques résidentielles de solaire, batteries, wallbox et pompes à chaleur, construit au Big Berlin Hack 2026. À partir de photos non triées, d'une transcription diarisée de la conversation et de notes vocales optionnelles, il remplit automatiquement des checklists d'installation complexes : tri de photos pixel-first dans des slots exacts avec quality gate (reflets, flou, doigts obstruant), remplissage de champs avec citations cliquables de photos et de transcription horodatée, scores de confiance et visibilité conditionnelle déterministe. Les garde-fous zéro-hallucination ne devinent jamais les réponses absentes ni ne pré-remplissent les signatures ; la détection de conflits cross-modaux signale les contradictions entre parole et image ainsi que les dangers du domaine (toits en amiante, armoires à fusibles obsolètes, dégagements de pompes à chaleur) avec des citations réglementaires allemandes en direct (TRGS 519, VDE-AR-N 4100, TA Lärm) via Tavily. Comprend un copilote vocal mains libres (Gradium STT/TTS), un mode terrain mobile avec file offline pour les caves, un routeur de modèles à deux niveaux (Gemini primaire, failover Nebius), un backend FastAPI, un frontend React 19 et une suite de benchmarks avec 100 % de taux zéro-hallucination et 86,3 % de précision des champs.",
  "PocketDesk - Your PC in your pocket":
    "Système personnel d'accès à distance né d'une simple frustration : ne plus vouloir transporter son ordinateur portable partout. PocketDesk transforme un téléphone Android en fenêtre sur un PC Windows : un host companion Windows diffuse le bureau via WebRTC, un backend de signalisation négocie la connexion sans exposer la machine publiquement, et le client Android offre des onglets hôte et des boutons d'action rapide pour contrôler l'ordinateur à distance. Le durcissement de sécurité est conçu autour d'un accès strictement privé (aucune exposition publique) et du verrouillage du téléphone, le stack WebRTC étant remplacé par une implémentation durcie avec repli legacy. Un projet personnel, gardé privé par choix - pas de publication publique.",
  "Quisby-Rhinestone - Beware of random QR codes":
    "Scanner de QR privacy-first qui ne fait jamais confiance à ce qu'il lit : rien n'est ouvert, rejoint, appelé, payé ou installé automatiquement - chaque action externe nécessite une confirmation explicite de l'utilisateur, et les codes de paiement ne peuvent être que copiés, jamais lancés. L'application Flutter (Android/iOS) décode et classifie les codes entièrement sur l'appareil (liens web, Wi-Fi, contacts, lieux, événements de calendrier, demandes de paiement) et exécute des heuristiques de liens hors ligne (IP brutes, caractères look-alike, raccourcisseurs, ports inhabituels), en masquant les mots de passe Wi-Fi et les paramètres de type token jusqu'à ce que l'utilisateur les révèle. Les liens web peuvent être analysés en option dans un sandbox Chromium distant jetable - seule l'URL quitte le téléphone - derrière un control plane FastAPI avec état éphémère Redis limité par TTL et un proxy de sortie Squid, retournant une capture d'écran et un rapport de risque étayé qui ne prétend jamais qu'un lien est « sûr ». Local-first partout : pas de comptes, pas d'historique cloud, archive SQLite exclue des sauvegardes du système, rétention contrôlée par l'utilisateur et export CSV RFC 4180 avec protection contre l'injection de formules. Sous licence Apache 2.0.",
  "Personal portfolio website":
    "Le site que vous consultez actuellement : portfolio responsive construit avec React + TypeScript (Vite), Tailwind CSS et shadcn/ui (Radix UI). Utilise Framer Motion, React Router, TanStack Query et formulaires avec React Hook Form + Zod; testé avec Vitest/React Testing Library, linté avec ESLint et déployé sur Vercel avec audits de sécurité GitHub Actions. Prise en charge multilingue incluse.",
};

//-------------------------------------------------------------------------
//------------------------GERMAN DESCRIPTIONS------------------------------
//-------------------------------------------------------------------------
const projectDescriptionsDe: Record<string, string> = {
  "Siemens - High-Frequency Real Time Monitoring System":
    "Gemeinsames Projekt der RWTH Aachen, Weiss Spindletechnologies und Siemens: Ich habe ein produktionsreifes, multithreaded Backend-System für Echtzeit-Monitoring mit hoher Frequenz konzipiert, entwickelt, getestet und bereitgestellt. Das Python-System verarbeitet große Mengen an Sensordaten über einen Message Broker (MQTT), überwacht und analysiert das Laufzeitverhalten von Maschinen und exportiert CSV-Ausgaben sowie Pandas/Matplotlib-Visualisierungen für weitere Analysen. Quellcode und Demos sind nicht öffentlich (Siemens-Eigentum).",
  "Langdrill - Educational platform (Stealth startup)":
    "Als Frontend-Entwickler arbeitete ich an einer KI-gestützten Bildungsplattform mit React+TS-Frontend und Python-basiertem FastAPI-Backend. Sie bietet rollenbasierten Zugang für Lehrkräfte/Studierende, KI-gestützte Aufgabenerstellung (Schreiben, Lesen, Hören mit TTS und Konversation mit KI/Sprachagent), Klassenverwaltung, Aufgabenverfolgung, Studierendenanalysen und ein Templatesystem. Angebunden an eine Supabase-Datenbank (PostgreSQL) für Benutzerauthentifizierung und Datenspeicherung.",
  "Beeing - The higher version of you":
    "KI-gestützte Sound-Healing-Plattform für personalisierte Affirmationen und geführte Meditation: Nutzer wählen Modus, Stimmung, Stimme und optionales Soundscape; ein LLM erzeugt das Skript, Multi-Provider-TTS synthetisiert Audio, Playback kombiniert Atemführung, Klanglandschaften und Wellness-Check-ins nach der Session. Monorepo mit Next.js-16/React-19/TypeScript-Frontend (FlowController-Sessionflow) und FastAPI/Python-Backend (Pydantic v2) für Gemini/OpenRouter-Generierung, TTS (ElevenLabs, Soniqo, Deepgram, GPT Audio), ElevenLabs-STT und Voice Cloning, Supabase/PostgreSQL (verzögerte anonyme Sessions, E-Mail/Passwort, Google OAuth, Session Claiming) und Storage für Stimmen und Soundscapes. Separates internes Analytics-Dashboard (React/Vite + FastAPI) für Nutzer, Sessions, KI/TTS/STT-Kosten, Wellness, Spracheingabe, Soundscapes und Infrastruktur. Tests mit pytest, Vitest und Playwright; CI/CD und Security via GitHub Actions; Deployment auf Vercel, Railway und Render.",
  "Simple Chat - AI-powered chatbot app":
    "KI-gestützte Chatbot-App mit Flutter-Mobile-Client und in Python geschriebenem FastAPI-Backend auf Render, unter Nutzung der Gemini-2.5-Flash-API und Supabase für Authentifizierung, persistenten Chatverlauf und Benutzereinstellungen. Die App ermöglicht Gespräche mit einem Chatbot in wählbarer Persönlichkeit und relativ längere Unterhaltungen; Kontext und Langzeitgedächtnis bleiben jedoch eine Herausforderung.",
  "Envrad - Beware of all of your surroundings":
    "Datenschutzorientierte Flutter-Android-App, die passiv die nahe drahtlose Umgebung kartiert: gleichzeitiges BLE- und Classic-Bluetooth-Scanning plus Wi-Fi-AP-Erkennung. Sie verfolgt Geräte über die Zeit, glättet RSSI zu qualitativer Nähe, korreliert Identitäten über randomisierte Adressen und bewertet erklärbare Verdachtsmomente mit Anomalie- und Störwarnungen - vollständig on-device (Drift/SQLite, keine Cloud, kein Konto). Geplant sind optional externe Raspberry-Pi-Module über USB-C oder Lightning für breiteres Spektrum und bessere Ergebnisse. Veröffentlicht unter der Envrad Non-Commercial Source License 1.0: Quellcode für nicht-kommerzielle Nutzung mit Pflicht zur Namensnennung verfügbar; kommerzielle Nutzung erfordert eine gesonderte schriftliche Vereinbarung.",
  "Lol Coach - Rift Rewind platform for coaching":
    "League-of-Legends-Coaching-Dashboard mit React+TS-Frontend und FastAPI-Backend, angebunden an die Riot-Games-API für Matchhistorie, Champion-Daten und Performance-Analysen. Die Web-App bietet mehrere Seiten für Matchhistorie, Champion-Synergien, Vorhersagen u. a., stets mit einer schwebenden Blase für einen kontextbewussten Chatbot-Assistenten zur Seite der aktuellen Seite für präzisere Insights.",
  "TuneTools - Personalized music for your day":
    "Pipeline, die Tageskontext (Nachrichten, Wetter, Kalender) in personalisierte Songs verwandelt: ein LLM erzeugt Musikspezifikationen und Lyrics, das YuE-Modell synthetisiert Audio auf RunPod und die Gemini-API erstellt Albumcover. Frontend auf Vercel, Backend auf Railway, verbunden mit Supabase für Authentifizierung, Datenerfassung und Speicherung von Audio und Artwork.",
  "Fintech CheckAI - Financial Fact checker":
    "Faktenprüfungsplattform, die Behauptungen in YouTube-Videos gegen offizielle Unternehmensquartalsberichte mit unveränderlichem versioniertem Speicher prüft. React+TS-Frontend und FastAPI-Backend; Tower.dev + Apache Iceberg für Dokumentenspeicher, RunPod für OCR/Audio-Transkription sowie LangChain + OpenAI für KI-Analyse mit Glaubwürdigkeitsbewertung und Follow-up-Chat.",
  "Bachelor Thesis (Machine Learning)":
    "Vergleichsstudie von ML-Klassifikationsmodellen zur frühen Diabeteserkennung an BRFSS-2015-Gesundheitsindikatoren: modulare Python-Pipeline mit Decision Tree, Logistic Regression, Random Forest und SVM, plus EDA, SMOTE-Resampling, JSON-Konfiguration und zentralisiertem Logging der Ergebnisse.",
  "Emotional Detection Deep Learning model":
    "Deep-Learning-Projekt zur Erkennung von 7 Emotionen aus Graustufen-Gesichtsbildern mit Transfer Learning (DenseNet121) und einer eigenen CNN, inkl. CLI, Webcam-UI für Live-Tests, FER-Dataset von Kaggle und optionaler TFLite/TensorRT/ONNX-Optimierung.",
  "Drone sound detection Machine Learning models":
    "ML-Projekt zur Erkennung und Klassifikation des Klangprofils von Drohnen, Hubschraubern und Hintergrundaudio mit CNN (Tiny und Robust) und klassischem ML (Random Forest, SVM, XGBoost, Gradient Boosting) sowie MFCC-Features; Ziel: Einbettung als Westen-Add-on für omnidirektionale Drohnenerkennung und präventive Feldwarnung für Soldaten.",
  "FFAO - Fluid Flow Around an Object ML models":
    "Forschungs-Codebase für 2D-inkompressible Strömung um einen Zylinder: reproduzierbare Pipeline von gestaffelten CFD-Datensätzen (Zenodo Re ≈ 100, optional LBM-Generierung) über Zarr/HDF5-Import und CFD-Validierungsplots bis zu ML-Modellen, die Geschwindigkeit, Druck und Wirbelstärke als physikalische Felder behandeln - nicht als generische Bilder. Hydra-gesteuerte Stufe 1: Import → Validierung → Baseline-Eval → CNN-Training, optional ConvLSTM-Rollout und FNO-Experimente über `main.py` und das Paket `ffaoml` (FlowDataset, Physik-Helfer, Checkpoints, Metriken). Doppelt lizenziert: Quellcode und Dokumentation unter Apache License 2.0; Datensätze, Modell-Checkpoints, Abbildungen und weitere Forschungsartefakte unter CC BY 4.0 - in beiden Fällen mit Pflicht zur Namensnennung.",
  "Machine Learning Models repository":
    "Sammlung von ML-Projekten: Klassifikationen (Iris, Brustkrebs, Titanic, Diabetes mit Decision Tree, Logistic Regression, KNN, Random Forest, SVM), Regression (Unternehmensgewinn), Clustering (Kundensegmentierung mit K-Means und Hierarchical), mit Python-Notebooks, scikit-learn und weiteren Bibliotheken.",
  "Reusable code snippets in-repository":
    "Ursprünglich ein Python-only-Repo mit einigen Terminalspielen in Skripten; heute speichere ich darin wiederverwendbare Code-Snippets aus beliebigen Sprachen: Utils, Terminalspiele, Spiele mit UI, API-Beispiele, UI-Komponenten und vollständige deploybare Backend-Templates (RESTful, GraphQL, WebSocket). Ständig im Wachstum, da ich aus jedem Projekt etwas Extrahierbares mitnehme.",
  "HelpVenz - Logistics and Aid for Venezuela":
    "Humanitäre Koordinationsplattform für Venezuela nach dem Erdbeben im Juni 2026. Mobile-first, Spanisch-first, schwache Verbindung: einheitlicher Feed für Bedarfe (Rettung, Wasser, Medizin) und Angebote, Personenregister (vermisst/sicher/verstorben) nach Name/Alter/Zone, Unterkunftsangebote/-anfragen, Gebäudemeldungen mit Schadensstufe und Rettungspriorität, Kartenansicht mit Clustering und Live-Dashboard. KI-Assistent „Brújula“ (LangChain ReAct über MiniMax M3) mit Live-Tool-Anzeige; Supabase Realtime, zweisprachig (ES/EN), Web Push und PWA. Next.js-16-Frontend, FastAPI-Backend, Supabase PostgreSQL (RLS), Deployment auf Vercel + FastAPI Cloud.",
  "MaxxWatt - Energy Management Platform":
    "Einreichung für den Berlin Energy Hackathon 2025: BESS-Monitoring- und Managementplattform mit Echtzeit-Analysen, Anomalieerkennung und Energieprognose für Li-Ion-Batterien in Solar-Speichersystemen. Systemarchitektur und Komponentendesign in Draw.io. FastAPI-Backend mit SSE-Streaming und React-Dashboard (Vite, shadcn-ui, Tailwind).",
  "MAXergy app - Your green planer helper":
    "KI-gestützter Planer für energetische Hausmodernisierung. Mobile-first TanStack-Start-Frontend und FastAPI-Backend mit Gemini-API für personalisierte Beratung. Produktionsnahe Pipeline für Wohnenergiemodellierung: BDEW-H0-Lastprofile, Gradtags-Heizung, PV-Dimensionierung und Annuitätenfinanzierung über 6 Upgrade-Szenarien. Vier Preisprognosemodelle (Constant, Trend, ETS, SARIMA) gegen Destatis-Indizes (2019–2025) backgetestet.",
  "Nothingness - Unity 2D arcade game":
    "Unity/C#-2D-Arcade-Weltraum-Shooter mit 8-Richtungs-Bewegung, dynamischer Schwierigkeitsskalierung und Buff/Debuff-System. Zwei Gegnertypen (Asteroiden, feindliche Schiffe), Power-ups und Power-downs (Schild, Tempo), persistente Highscores per JSON und umfassendes Audiosystem mit selbst erstellten Pixel-Art-Sprites.",
  "Pongilike - 2D multiplayer Pong Game":
    "Klassisches Zwei-Spieler-Pong in Unity/C# mit 2D-Physik: physikbasierter Ball mit zufälliger Richtung und Geschwindigkeit, Kollision mit Schlägern und Wänden, automatisches Scoring mit UI-Updates, Pause/Fortsetzen und Soundeffekte für Treffer, Abpraller und Punkte. Alle Grafiken handgezeichnet.",
  "Atryon Chrome Extension - Your virtual try-on":
    "Chrome-Erweiterung für Virtual Try-On: Kleidungsstück von der Seite wählen oder per Drag-and-Drop, eigenes Foto hinzufügen, KI-Try-on-Ergebnis erhalten. Side-Panel-UI mit Content Script „von Seite auswählen“; FastAPI-Backend mit Black-Forest-Labs-FLUX-API für Multi-Image-Composition (MIC), Polling und Download. Zusätzliche Endpoints für Text-To-Image (TTI) und Image Edit With Mask (IDWM).",
  "Prod Watch - Inventory and cashier system":
    "Multi-Tenant-SaaS für Inventar und Kasse mit einem oder mehreren Lagern. React-19- + TanStack-Start-Frontend und Spring-Boot-3- + Java-17-Backend: Bestandsbewegungen (/IN /OUT /TRANSFER /ADJUSTMENT), Kasse mit Multi-Lager-Warenkorb, Transaktionshistorie, Audit-Log und Ökosystem-Multi-Tenancy mit RBAC. Supabase PostgreSQL mit Flyway-Migrationen und Supabase Auth (JWT).",
  "CorpuScan - Financial document summarization":
    "Mitwirkung am Big Berlin Hack: CorpuScan wandelt dichte Finanzdokumente in kurze Executive-Video-Briefings um und bietet KI-gestützte Audit-Untersuchung. PDF-Upload, URL oder Query für Video; oder Finanzdokumente (CSV, TXT, XLSX, PDF, DOCX) für Betrugsanalyse. Multi-Agent-Pipeline (Gemini 2.5 Pro, OpenAI) mit ElevenLabs TTS, Hera API Motion Graphics und DFS-Dokumentengraph mit Abweichungserkennung über Dateien.",
  "Companion Sonion - VSCode extension":
    "VS-Code-Erweiterung und standalone Electron-Desktop-App mit animierten Begleitern im Arbeitsbereich. Panel- und Explorer-Rendermodi, Drag-and-Drop, Mausrad-Resize, eigene Assets (GIF/PNG/WebM), Profile speichern/laden, Import/Export, persistenter Zustand. Standalone-App: transparente rahmenlose Fenster, Always-on-top, System Tray, Shortcuts und Asset-Cache - für Spaß und Anpassung gebaut. Veröffentlicht unter der Polyform Noncommercial License 1.0.0: kostenlos für private, Forschungs-, Bildungs- und gemeinnützige Nutzung mit Namensnennung; kommerzielle Nutzung erfordert eine gesonderte schriftliche Genehmigung.",
  "CTAS - Configurable Token Authentication System":
    "Eigenständiger, selbst gehosteter Authentifizierungsdienst in Rust, der die Auth von der Anwendung entkoppelt. Stellt kurzlebige, Ed25519-signierte JWT-Access-Tokens und opake Refresh-Tokens mit Session-Familien aus - die Wiederverwendung eines Refresh-Tokens widerruft die gesamte Familie; Logout und Logout-all mit optionaler SQLite-Persistenz, die Neustarts übersteht. API-Dienste validieren Tokens lokal über eine Drop-in-Middleware (Layer-1-Guards) anhand des veröffentlichten JWKS-Endpunkts - keine Datenbank und kein Aufruf des Auth-Servers pro Request. Als Cargo-Workspace organisiert (auth-core, auth-server, auth-middleware, authd-CLI, example-api), vollständig über JSON-Konfigurationsdateien mit Env-Var-Overrides gesteuert; mit Docker Compose, Render/Railway-Deployment-Guides, Postman-Collection und normativer Protokollspezifikation. Veröffentlicht unter der CTAS License 1.0: Quellcode für nicht-kommerzielle Nutzung mit Pflicht zur Namensnennung verfügbar; kommerzielle Nutzung erfordert eine gesonderte Vereinbarung.",
  "Monitor bar - Your resource device monitoring tool":
    "Cross-Platform-Monitor-Bar-Monorepo (Windows zuerst): leichte MonitorBar-Desktop-App in WPF/.NET 10 mit MVVM und Dependency Injection über App-, Core-, UI-, Platform- und Infrastructure-Schichten. Andockbare Rand-Leiste und Tray-UI für CPU, Speicher, GPU/VRAM, Disk, Netzwerk und Akku per Win32 und Performance Counters (keine Drittanbieter-Sensoren in v1), Bildschirmreservierung via AppBar-API. Einstellungen für Themes, eigene Farben, Multi-Monitor, Overlay-Deckkraft, Autostart und Diagnose; 98 automatisierte Tests und GitHub-Actions-CI auf windows-latest. Linux- und iOS-Ports geplant.",
  "Cogmerge - Collaboration developer tool":
    "Cogmerge bewahrt das „Warum“ hinter Code-Entscheidungen im Team - abgelehnte Alternativen, bewusste Auslassungen und tragende Constraints, die beim Schließen einer Agenten-Konversation verloren gehen. Anders als Git indexiert es Begründungen nach Code-Oberfläche (Pfad:Symbol) via Cognee und Qdrant. SEAL erfasst Intent aus fertigen Branches; CHECK holt passende Einträge vor Merges und blockiert Widersprüche. Stdlib-Python-Installation ohne Abhängigkeiten, Claude Code, Cursor und Codex via Agent Skills und AGENTS.md - kein CLI-Daemon, kein MCP-Server. Optionaler Slack-Slash-Befehl.",
  "Drone battery performance prediction system":
    "Hybrides Physik- + ML-System zur Vorhersage und Optimierung von Drohnenbatterien in Kälte. Vier Schichten: Feature-Engineering mit 22 Zeitreihen-Features aus Telemetrie; PyTorch-LSTM für nächsten Spannungs- und Temperatur-Schritt; Equivalent-Circuit-Modell + thermischer Simulator als Physik-Baseline mit residueller ML-Korrektur; regelbasierter Controller für Strombegrenzung und Vorheizen. Verifiziert mit Hypothesis Property-Based Tests.",
  "Ranting Chant - Housing middleman platform":
    "Full-Stack-Immobilienplattform im Frutiger-Aero-Design. Mieter melden Wohn- und Wartungsprobleme per natürlichsprachlichem Chat mit optionaler Spracheingabe; Google Gemini klassifiziert nach Typ, Dringlichkeit, Sentiment und Eskalation. Rollenbasierte Dashboards für Manager/Eigentümer; E-Mail/SMS via Resend und Twilio; ElevenLabs und Gradium für Transkription und TTS. Produktionsreifes PostgreSQL-Schema mit normalisierten Tabellen, RLS und Supabase Auth.",
  "VERITAS protocol PPAVI - Privacy first":
    "Privacy-Preserving Age Verification Infrastructure (PPAVI) - v1-Referenzimplementierung des VERITAS-Protokolls. Monorepo-MVP: React + TanStack Start (untrusted presentation layer auf Cloudflare Workers), ASP.NET Core 8 REST-API (Multipart-Dokumentenintake, Orchestrierung, einmalige Private-Key-Auslieferung), Rust-gRPC-Kryptokern (Ed25519, issuer-scoped PseudoID, Credential-Signing), Supabase/PostgreSQL nur für öffentliche Credential-Metadaten. Kern-Invariante: einmal verifizieren, Dokument verwerfen, nur kryptografischen Nachweis behalten - keine PII, OCR oder Private Keys serverseitig; Frontend parst keine Dokumente und führt keine Krypto aus. Registrierungspipeline lokal end-to-end testbar; echte Ausweisextraktion und Produktions-HMAC/Key-Custody ausstehend. Veröffentlicht unter der VERITAS PPAVI Source License 1.0 (Namensnennung und nicht-kommerzielle Nutzung): Quellcode für private, akademische und gemeinnützige Nutzung mit Pflicht zur Namensnennung verfügbar; kommerzielle Nutzung erfordert eine vorherige schriftliche Genehmigung.",
  "F1 penalty predictor - Anticipate stewards":
    "Forschungspipeline zur Analyse von Formel-1-Steward-Entscheidungen: supervisiertes XGBoost-Modell (V1/V2), das FIA-Strafschwere lernt, plus deterministischer normativer Regelengine. Dataset-Pipeline aus FIA-PDFs (2019 + 2025), angereichert mit Ergast- und FastF1-Telemetrie, 3-Klassen-Vorhersage (keine Strafe / minor / major). V1: Validierungs-Macro-F1 0,402 (Train 2019, Val 2025); Abweichungsberichte zur Regel-Baseline (52,6 % Übereinstimmung gesamt, 79,8 % ohne Manual-Review). Ablations, leakage-sichere Features, pytest; Saisons 2020–2024 und Test-Splits auf der Roadmap.",
  "DreamGuard - Robot action safety middleware":
    "Fail-closed-Safety-Middleware für die Action-Chunks des Robotermodells Dream-1: Dream-1 entscheidet, was ein bimanualer YAM-Roboter tun soll; DreamGuard validiert jeden Action-Chunk unabhängig, bevor er den Simulator oder Controller erreicht, blockiert unsichere oder nicht verifizierbare Aktionen und erklärt jede Entscheidung. Eine blockierte Aktion wird nie ausgeführt: Der Roboter hält seine zuletzt genehmigte Pose und der Lauf stoppt nach wiederholten Blocks. Die Prüfungen umfassen Gelenkpositions-, Zeilenschritt- und Geschwindigkeitsgrenzen, Gripper-Bereiche mit Clamping, Finite-Value-Validierung sowie optional Workspace- und Endeffektor-Abstands-Constraints per Vorwärtskinematik, mit strukturierten Findings und einem Risk Score pro Report. Gegen echte Dream-1-Ausgaben verifiziert (61 bezahlte Inferenzaufrufe: in einem 20-Call-Lauf 11 Chunks genehmigt, 9 blockiert - alles echte Gelenklimit-Verletzungen, null Fehlverwürfe). Enthält einen lokalen MuJoCo-Bimanual-YAM-Simulator mit Kameras, Offline-Replay aufgezeichneter Sessions, ein FastAPI-Backend und ein React-Dashboard mit Live-Safety-Events.",
  "WorthJob - Know if a job is worth your time":
    "Persönlicher KI-Karriere-Filter, der zu jeder Stellenanzeige drei Fragen beantwortet - Kann ich ihr vertrauen? Passe ich gut? Ist sie richtig für mich? - und eine klare Empfehlung liefert. Gebaut als Chrome-Erweiterung (Manifest-V3-Sidepanel), die über HTTPS+JWT mit einem FastAPI-Backend und Supabase PostgreSQL kommuniziert; KI-Schlüssel und Datenbank-Zugangsdaten verlassen das Backend nie. Untersucht Stellenanzeigen mit SSRF-geschütztem Fetching, JSON-LD-/Textextraktion und Fallback auf eingefügte Beschreibungen, normalisiert sie mit Gemini und recherchiert Arbeitgeber unabhängig mit Tavily, wobei Evidenz mit Quellenlinks gespeichert wird. Die Trust Engine bewertet Betrugsrisiko, Ghost-Job-Risiko und Arbeitgebertransparenz; die Engines Candidate Fit und Personal Alignment bewerten jede Stelle gegen das geprüfte CV-Profil des Nutzers (privat hochgeladen, vor der KI-Verarbeitung redigiert) und die Präferenzen, mit explizit angezeigten unverifizierten Anforderungen. Eine Empfehlungs-Engine kombiniert sie (40/35/25) hinter einem Trust-Safety-Gate zu einem von fünf Labels mit Erklärbarkeit, Evidenzlinks und nächsten Schritten.",
  "Repilot - AI site visit copilot":
    "Multimodaler KI-Copilot für Vor-Ort-Termine bei privaten Solar-, Batterie-, Wallbox- und Wärmepumpen-Installationen, gebaut beim Big Berlin Hack 2026. Aus unsortierten Baustellenfotos, einem diarisierten Gesprächstranskript und optionalen Sprachnotizen füllt er komplexe Installations-Checklisten automatisch aus: pixel-first-Fotosortierung in exakte Slots mit Quality-Gate (Reflexionen, Unschärfe, Finger im Bild), belegbasiertes Ausfüllen mit klickbaren Foto- und zeitgestempelten Transkript-Zitaten, Konfidenz-Scores und deterministischer Conditional Visibility. Zero-Hallucination-Guardrails raten fehlende Antworten nie und füllen Unterschriften nie vorab aus; die cross-modale Konflikterkennung meldet Widersprüche zwischen Gesprochenem und Sichtbarem sowie Domänen-Gefahren (Asbestdächer, veraltete Sicherungsschränke, Wärmepumpen-Abstände) mit Live-Zitaten deutscher Vorschriften (TRGS 519, VDE-AR-N 4100, TA Lärm) via Tavily. Enthält einen Hands-free-Sprachcopiloten (Gradium STT/TTS), Mobile-Field-Mode mit Keller-Offline-Queue, einen Two-Tier-Model-Router (Gemini primär, Nebius-Failover), FastAPI-Backend, React-19-Frontend und eine Benchmark-Suite mit 100 % Zero-Hallucination-Rate und 86,3 % Feld-Accuracy.",
  "PocketDesk - Your PC in your pocket":
    "Persönliches Remote-Access-System, geboren aus einem einfachen Wunsch: den Laptop nicht überall mitschleppen zu müssen. PocketDesk verwandelt ein Android-Handy in ein Fenster zum Windows-PC: Ein Windows-Host-Companion streamt den Desktop über WebRTC, ein Signaling-Backend vermittelt die Verbindung, ohne die Maschine öffentlich zu exponieren, und der Android-Client bietet Host-Tabs und Quick-Action-Buttons zur Fernsteuerung des Computers. Das Security-Hardening ist auf rein privaten Zugriff ausgelegt (keine öffentliche Exposition) und Phone Lock; der WebRTC-Stack wird durch eine gehärtete Implementierung mit Legacy-Fallback ersetzt. Ein persönliches Projekt, bewusst privat gehalten - kein öffentliches Release.",
  "Quisby-Rhinestone - Beware of random QR codes":
    "Privacy-first-QR-Scanner, der nie vertraut, was er liest: Nichts wird automatisch geöffnet, beigetreten, angerufen, bezahlt oder installiert - jede externe Aktion erfordert eine explizite Nutzerbestätigung, und Zahlungscodes können nur kopiert, nie gestartet werden. Die Flutter-App (Android/iOS) dekodiert und klassifiziert Codes vollständig auf dem Gerät (Web-Links, WLAN, Kontakte, Orte, Kalendertermine, Zahlungsanfragen) und führt Offline-Link-Heuristiken aus (rohe IPs, Look-alike-Zeichen, Shortener, ungewöhnliche Ports), wobei WLAN-Passwörter und tokenartige Parameter verborgen bleiben, bis der Nutzer sie enthüllt. Web-Links können optional in einer wegwerfbaren Remote-Chromium-Sandbox analysiert werden - nur die URL verlässt das Telefon - hinter einer FastAPI-Control-Plane mit TTL-begrenztem flüchtigem Redis-State und einem Squid-Egress-Proxy; zurück kommen ein Screenshot und ein evidenzgestützter Risikobericht, der nie behauptet, ein Link sei 'sicher'. Durchgängig local-first: keine Konten, keine Cloud-Historie, SQLite-Archiv von OS-Backups ausgeschlossen, nutzerkontrollierte Aufbewahrung und RFC-4180-CSV-Export mit Formel-Injection-Schutz. Lizenziert unter Apache 2.0.",
  "Personal portfolio website":
    "Die Website, die Sie gerade sehen: responsives Portfolio mit React + TypeScript (Vite), Tailwind CSS und shadcn/ui (Radix UI). Framer Motion, React Router, TanStack Query, React Hook Form + Zod; Vitest/React Testing Library, ESLint, Deployment auf Vercel mit GitHub-Actions-Sicherheitsaudits. Mehrsprachig.",
};

//-------------------------------------------------------------------------
//---------------------------------Exports---------------------------------
//-------------------------------------------------------------------------
//export const projects_language: Project[] = projects_en.map((project) => ({
//  ...project,
//  description: projectDescriptionslanguage[project.title] ?? project.description,
//  tags: [...project.tags],
//  classifications: [...project.classifications],
//}));
export const projects_fr: Project[] = projects_en.map((project) => ({
  ...project,
  description: projectDescriptionsFr[project.title] ?? project.description,
  tags: [...project.tags],
  classifications: [...project.classifications],
}));

export const projects_es: Project[] = projects_en.map((project) => ({
  ...project,
  description: projectDescriptionsEs[project.title] ?? project.description,
  tags: [...project.tags],
  classifications: [...project.classifications],
}));

export const projects_de: Project[] = projects_en.map((project) => ({
  ...project,
  description: projectDescriptionsDe[project.title] ?? project.description,
  tags: [...project.tags],
  classifications: [...project.classifications],
}));

/** Returns language-specific projects, with English fallback. */
export const getProjectsByLanguage = (languageCode: string): Project[] => {
  //if (languageCode === "languagecode") return projects_language;
  if (languageCode === "fr") return projects_fr;
  if (languageCode === "es") return projects_es;
  if (languageCode === "de") return projects_de;
  return projects_en;
};
