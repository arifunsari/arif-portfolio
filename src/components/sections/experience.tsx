"use client";

import { getExperience } from "@/lib/content";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Card } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

export function Experience() {
  const experience = getExperience();

  return (
    <section id="experience" className="section-padding bg-surface/30">
      <div className="container-custom">
        <SectionHeading
          label="Experience"
          title="Professional Journey"
          description="Building AI systems and mentoring the next generation of data scientists."
        />

        <div className="max-w-3xl mx-auto space-y-8">
          {experience.map((exp, i) => (
            <FadeIn key={exp.id} delay={i * 0.15}>
              <Card hover className="relative">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-[14px] bg-primary/10 text-primary shrink-0">
                    <Briefcase size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-semibold text-text">{exp.title}</h3>
                        <p className="text-primary text-sm">{exp.company}</p>
                      </div>
                      <span className="text-xs text-secondary bg-surface px-3 py-1 rounded-full border border-border shrink-0">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-secondary text-sm mt-3 leading-relaxed">
                      {exp.description}
                    </p>
                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-secondary"
                        >
                          <span className="w-1 h-1 rounded-full bg-accent shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
