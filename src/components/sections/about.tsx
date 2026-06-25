"use client";

import { getProfile, getTimeline } from "@/lib/content";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Card } from "@/components/ui/card";

const expertise = [
  "AI Engineering", "Machine Learning", "Deep Learning", "NLP",
  "Generative AI", "LangChain", "LangGraph", "FastAPI",
  "Prompt Engineering", "RAG", "Vector Databases", "Enterprise AI",
];

export function About() {
  const profile = getProfile();
  const timeline = getTimeline();

  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="About Me"
          title="Crafting Intelligent Systems"
          description="Passionate about turning complex AI concepts into production-ready solutions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <FadeIn direction="right">
            <div className="relative">
              <div className="aspect-[4/5] max-w-md mx-auto rounded-[20px] bg-gradient-to-br from-primary/10 to-accent/10 border border-border overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-5xl font-bold text-white">
                    AA
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2}>
            <div>
              <p className="text-secondary text-lg leading-relaxed mb-6">
                {profile.bio}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {expertise.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 text-xs rounded-full bg-surface text-secondary border border-border hover:border-primary/30 hover:text-primary transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <h3 className="text-lg font-semibold text-text mb-4">Journey</h3>
              <div className="space-y-4">
                {timeline.map((item, i) => (
                  <div key={item.year} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full bg-primary shrink-0 mt-1.5" />
                      {i < timeline.length - 1 && (
                        <div className="w-px flex-1 bg-border mt-1" />
                      )}
                    </div>
                    <Card className="flex-1 !p-4 mb-2" hover>
                      <span className="text-xs text-primary font-medium">{item.year}</span>
                      <h4 className="text-sm font-semibold text-text mt-1">{item.title}</h4>
                      <p className="text-xs text-secondary mt-1">{item.description}</p>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
