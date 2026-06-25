"use client";

import { motion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { getProfile } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Typewriter } from "@/components/shared/typewriter";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { ParticleBackground } from "@/components/shared/particle-background";
import { FadeIn } from "@/components/shared/fade-in";

const typewriterWords = [
  "AI Engineer",
  "Data Scientist",
  "LLM Developer",
  "RAG Engineer",
  "Machine Learning Engineer",
  "Python Developer",
];

export function Hero() {
  const profile = getProfile();

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center grid-bg overflow-hidden">
      <ParticleBackground />

      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10 pt-32 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <FadeIn>
              <p className="text-secondary text-lg mb-2">Hi, I&apos;m</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text font-[family-name:var(--font-geist-sans)] leading-tight">
                {profile.name}
              </h1>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="mt-4 space-y-1">
                {profile.roles.map((role) => (
                  <p key={role} className="text-xl md:text-2xl text-secondary">
                    {role}
                  </p>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="mt-6 h-10">
                <Typewriter
                  words={typewriterWords}
                  className="text-2xl md:text-3xl font-semibold text-gradient"
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="mt-6 text-secondary text-lg leading-relaxed max-w-lg">
                {profile.tagline}
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button onClick={() => window.open(profile.resumeUrl, "_blank")}>
                  <Download size={16} />
                  Download Resume
                </Button>
                <Button variant="outline" onClick={() => scrollTo("#projects")}>
                  View Projects
                  <ArrowRight size={16} />
                </Button>
                <Button variant="outline" onClick={() => scrollTo("#contact")}>
                  Contact Me
                </Button>
              </div>
            </FadeIn>

            <FadeIn delay={0.5}>
              <div className="mt-6 flex gap-3">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-[14px] border border-border text-secondary hover:text-text hover:border-primary/30 transition-all"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-[14px] border border-border text-secondary hover:text-text hover:border-primary/30 transition-all"
                >
                  <FaLinkedin size={20} />
                </a>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.3} direction="left" className="hidden lg:block">
            <div className="relative">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full aspect-square max-w-md mx-auto"
              >
                <div className="absolute inset-0 rounded-[20px] bg-gradient-to-br from-primary/10 to-accent/10 border border-border glow-primary" />
                <div className="absolute inset-4 rounded-[18px] bg-card border border-border flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl font-bold text-white">
                      AA
                    </div>
                    <p className="text-text font-semibold text-lg">{profile.name}</p>
                    <p className="text-primary text-sm mt-1">AI Engineer</p>
                    <div className="mt-6 flex justify-center gap-2 flex-wrap">
                      {["LLM", "RAG", "ML", "Agents"].map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.6}>
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Projects", value: profile.stats.projects, suffix: "+" },
              { label: "Students Mentored", value: profile.stats.studentsMentored, suffix: "+" },
              { label: "Years Experience", value: profile.stats.yearsExperience, suffix: "+" },
              { label: "Technologies", value: profile.stats.technologies, suffix: "+" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center p-6 rounded-[18px] border border-border bg-card/50"
              >
                <p className="text-3xl md:text-4xl font-bold text-text font-[family-name:var(--font-geist-sans)]">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm text-secondary mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
