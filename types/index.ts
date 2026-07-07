import type { LucideIcon } from "lucide-react";

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  process: { title: string; description: string }[];
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  description: string;
  image: string;
  year: string;
  services: string[];
  results: { label: string; value: string }[];
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  image: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export interface CoreValue {
  title: string;
  description: string;
  icon: LucideIcon;
}
