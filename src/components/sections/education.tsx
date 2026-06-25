"use client";

import { GraduationCap } from "lucide-react";
import { getEducation } from "@/lib/content";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Card } from "@/components/ui/card";

export function Education() {
  const education = getEducation();

  return (
    <section id="education" className="section-padding bg-surface/30">
      <div className="container-custom">
        <SectionHeading
          label="Education"
          title="Academic Background"
        />

        <div className="max-w-2xl mx-auto space-y-6">
          {education.map((item, i) => (
            <FadeIn key={item.id} delay={i * 0.15}>
              <Card hover>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-[14px] bg-accent/10 text-accent shrink-0">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text">{item.degree}</h3>
                    <p className="text-primary text-sm">{item.institution}</p>
                    <span className="text-xs text-secondary">{item.period}</span>
                    <p className="text-sm text-secondary mt-2 leading-relaxed">
                      {item.description}
                    </p>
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
