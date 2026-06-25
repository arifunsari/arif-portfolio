export interface Profile {
  name: string;
  title: string;
  roles: string[];
  tagline: string;
  bio: string;
  email: string;
  location: string;
  resumeUrl: string;
  social: {
    github: string;
    linkedin: string;
    twitter: string;
  };
  stats: {
    projects: number;
    studentsMentored: number;
    yearsExperience: number;
    technologies: number;
  };
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  responsibilities: string[];
}

export interface SkillCategory {
  name: string;
  skills: { name: string; level: number }[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  thumbnail: string;
  categories: string[];
  techStack: string[];
  features: string[];
  github?: string;
  demo?: string;
  problem: string;
  solution: string;
  challenges: string[];
  futureImprovements: string[];
  featured: boolean;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  url?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  readingTime: number;
  publishedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  type: "mentor" | "student" | "manager";
}

export interface Achievement {
  id: string;
  label: string;
  value: string;
  icon: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}
