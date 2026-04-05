// ============================================
// TypeScript Types for Portfolio
// ============================================

export interface Project {
  id: string;
  title: string;
  category: "Web" | "Mobile" | "Branding" | "UI/UX";
  year: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  featured: boolean;
}

export interface Stat {
  value: string;
  label: string;
  rawValue?: number;
}
