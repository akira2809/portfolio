// ============================================
// Portfolio Data — Realistic Vietnamese Freelancer
// ============================================

import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "1",
    title: "FinFlow Dashboard",
    category: "Web" as const,
    year: "2025",
    description:
      "Real-time analytics dashboard for a fintech startup. Reduced report generation time by 70% with automated data pipelines.",
    image: "https://picsum.photos/seed/finflow/1200/800",
    tags: ["React", "TypeScript", "D3.js", "Node.js"],
    liveUrl: "#",
    featured: true,
  },
  {
    id: "2",
    title: "MediCare App",
    category: "Mobile" as const,
    year: "2024",
    description:
      "Healthcare appointment booking and telemedicine app serving 50K+ users. HIPAA-compliant with video consultation.",
    image: "https://picsum.photos/seed/medicare/1200/800",
    tags: ["React Native", "Expo", "Firebase"],
    liveUrl: "#",
    featured: true,
  },
  {
    id: "3",
    title: "Sakura Brand Identity",
    category: "Branding" as const,
    year: "2024",
    description:
      "Complete brand identity for a Japanese-inspired skincare brand — logo, packaging system, and comprehensive guidelines.",
    image: "https://picsum.photos/seed/sakura/1200/800",
    tags: ["Figma", "Illustrator", "Brand Strategy"],
    liveUrl: "#",
    featured: true,
  },
  {
    id: "4",
    title: "FoodBox E-Commerce",
    category: "Web" as const,
    year: "2024",
    description:
      "High-performance food delivery platform with real-time order tracking and AI-powered recommendations.",
    image: "https://picsum.photos/seed/foodbox/1200/800",
    tags: ["Next.js", "Stripe", "Algolia"],
    liveUrl: "#",
    featured: false,
  },
  {
    id: "5",
    title: "EduPath Platform",
    category: "UI/UX" as const,
    year: "2024",
    description:
      "EdTech platform redesign focused on accessibility. Increased course completion rate by 45%.",
    image: "https://picsum.photos/seed/edupath/1200/800",
    tags: ["Figma", "Prototyping", "User Research"],
    liveUrl: "#",
    featured: false,
  },
  {
    id: "6",
    title: "CloudSync SaaS",
    category: "Web" as const,
    year: "2023",
    description:
      "Enterprise cloud management dashboard with multi-cloud support and automated optimization recommendations.",
    image: "https://picsum.photos/seed/cloudsync/1200/800",
    tags: ["Next.js", "Supabase", "Tailwind CSS"],
    liveUrl: "#",
    featured: false,
  },
];

export const skills = [
  { name: "UI/UX Design", level: 95, icon: "code" },
  { name: "Frontend Development", level: 92, icon: "palette" },
  { name: "Brand Identity", level: 85, icon: "layers" },
  { name: "Motion Design", level: 78, icon: "play" },
  { name: "Backend Development", level: 72, icon: "server" },
  { name: "Design Systems", level: 90, icon: "target" },
];

export const timeline = [
  {
    year: "2025",
    title: "Senior Product Designer & Frontend Dev",
    company: "Freelance / Remote",
    description:
      "Independent designer-developer working with international clients. Specializing in fintech, healthcare, and SaaS products.",
  },
  {
    year: "2023",
    title: "Lead Designer & Frontend Lead",
    company: "TechVina Studio",
    description:
      "Led a team of 5 designers. Established the company's design system adopted across 30+ client projects.",
  },
  {
    year: "2021",
    title: "Product Designer",
    company: "Creave Agency",
    description:
      "Designed interfaces for 25+ projects including e-commerce, dashboards, and mobile apps.",
  },
  {
    year: "2019",
    title: "Junior Designer & Frontend Dev",
    company: "Pixel Labs",
    description:
      "Started professional career. Learned React and Vue. Contributed to 10+ web projects.",
  },
];

export const stats = [
  { value: "6+", label: "Years Experience", rawValue: 6 },
  { value: "45+", label: "Projects Shipped", rawValue: 45 },
  { value: "25+", label: "Happy Clients", rawValue: 25 },
  { value: "8", label: "Awards Won", rawValue: 8 },
];

export const services = [
  "Product Design",
  "UI/UX Design",
  "Brand Identity",
  "Frontend Development",
  "Motion Design",
  "Design Systems",
  "Strategy Consulting",
  "Prototyping",
];
