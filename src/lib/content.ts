import profile from "../../content/profile.json";
import experience from "../../content/experience.json";
import skills from "../../content/skills.json";
import projects from "../../content/projects.json";
import certifications from "../../content/certifications.json";
import blog from "../../content/blog.json";
import testimonials from "../../content/testimonials.json";
import achievements from "../../content/achievements.json";
import education from "../../content/education.json";
import timeline from "../../content/timeline.json";
import type {
  Achievement,
  BlogPost,
  Certification,
  Education,
  Experience,
  Profile,
  Project,
  SkillCategory,
  Testimonial,
  TimelineItem,
} from "@/types";

export function getProfile(): Profile {
  return profile as Profile;
}

export function getExperience(): Experience[] {
  return experience as Experience[];
}

export function getSkills(): SkillCategory[] {
  return skills as SkillCategory[];
}

export function getProjects(): Project[] {
  return projects as Project[];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((p) => p.featured);
}

export function getCertifications(): Certification[] {
  return certifications as Certification[];
}

export function getBlogPosts(): BlogPost[] {
  return blog as BlogPost[];
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getBlogPosts().find((p) => p.slug === slug);
}

export function getTestimonials(): Testimonial[] {
  return testimonials as Testimonial[];
}

export function getAchievements(): Achievement[] {
  return achievements as Achievement[];
}

export function getEducation(): Education[] {
  return education as Education[];
}

export function getTimeline(): TimelineItem[] {
  return timeline as TimelineItem[];
}

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const projectFilters = [
  "All",
  "AI",
  "LLM",
  "ML",
  "Computer Vision",
  "NLP",
  "RAG",
  "FastAPI",
];

export const blogCategories = [
  "All",
  "AI",
  "Python",
  "LLMs",
  "Machine Learning",
  "Career",
  "Prompt Engineering",
];
