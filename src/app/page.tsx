import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Certifications } from "@/components/sections/certifications";
import { Blog } from "@/components/sections/blog";
import { GitHubSection } from "@/components/sections/github-section";
import { Testimonials } from "@/components/sections/testimonials";
import { Achievements } from "@/components/sections/achievements";
import { Education } from "@/components/sections/education";
import { Resume } from "@/components/sections/resume";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Certifications />
      <Blog />
      <GitHubSection />
      <Testimonials />
      <Achievements />
      <Education />
      <Resume />
      <Contact />
    </>
  );
}
