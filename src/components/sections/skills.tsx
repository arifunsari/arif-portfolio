"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { getSkills } from "@/lib/content";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Card } from "@/components/ui/card";

export function Skills() {
  const skills = getSkills();
  const [activeCategory, setActiveCategory] = useState(0);

  const allSkillNames = skills.flatMap((c) => c.skills.map((s) => s.name));

  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Skills"
          title="Technical Expertise"
          description="A comprehensive toolkit for building intelligent AI systems."
        />

        <FadeIn>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {skills.map((cat, i) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(i)}
                className={`px-4 py-2 text-sm rounded-full transition-all duration-200 ${
                  activeCategory === i
                    ? "bg-primary text-white"
                    : "bg-surface text-secondary border border-border hover:border-primary/30"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <Card className="max-w-3xl mx-auto">
            <h3 className="text-lg font-semibold text-text mb-6">
              {skills[activeCategory].name}
            </h3>
            <div className="space-y-4">
              {skills[activeCategory].skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm text-text">{skill.name}</span>
                    <span className="text-xs text-secondary">{skill.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-surface overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-12">
            <h3 className="text-center text-sm font-medium text-secondary mb-6">
              Technology Cloud
            </h3>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {allSkillNames.map((name, i) => (
                <motion.span
                  key={name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.02 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-4 py-2 text-sm rounded-[14px] bg-card border border-border text-secondary hover:text-primary hover:border-primary/30 cursor-default transition-colors"
                >
                  {name}
                </motion.span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
