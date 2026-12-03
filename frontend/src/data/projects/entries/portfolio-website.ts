import { defineProject } from "../types";

export default defineProject({
  id: "portfolio-website",
  title: "Personal portfolio website",
  image: "/images/logo.jpeg",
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
    "HTML5",
  ],
  classifications: ["Frontend", "Web", "Personal"],
  links: {
    live_demo: "https://per-web-venzer.vercel.app",
    github: "https://github.com/Rouxxel/per_web_venzer",
  },
  description: {
    en: "The website you are currently on: a responsive portfolio built with React + TypeScript (Vite), Tailwind CSS and shadcn/ui (Radix UI). Uses Framer Motion animations, React Router, TanStack Query and forms with React Hook Form + Zod; tested with Vitest/React Testing Library, linted with ESLint and deployed on Vercel with GitHub Actions security auditing. Supports multiple languages.",
    es: "El sitio web en el que estás ahora: portafolio responsivo construido con React + TypeScript (Vite), Tailwind CSS y shadcn/ui (Radix UI). Usa animaciones con Framer Motion, React Router, TanStack Query y formularios con React Hook Form + Zod; probado con Vitest/React Testing Library, linting con ESLint y desplegado en Vercel con auditorías de seguridad en GitHub Actions. Tiene soporte para varios lenguajes",
    fr: "Le site que vous consultez actuellement : portfolio responsive construit avec React + TypeScript (Vite), Tailwind CSS et shadcn/ui (Radix UI). Utilise Framer Motion, React Router, TanStack Query et formulaires avec React Hook Form + Zod; testé avec Vitest/React Testing Library, linté avec ESLint et déployé sur Vercel avec audits de sécurité GitHub Actions. Prise en charge multilingue incluse.",
    de: "Die Website, die Sie gerade sehen: responsives Portfolio mit React + TypeScript (Vite), Tailwind CSS und shadcn/ui (Radix UI). Framer Motion, React Router, TanStack Query, React Hook Form + Zod; Vitest/React Testing Library, ESLint, Deployment auf Vercel mit GitHub-Actions-Sicherheitsaudits. Mehrsprachig.",
  },
});
