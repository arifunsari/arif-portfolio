"use client";

import { Trophy, Users, Mic, GitBranch, type LucideIcon } from "lucide-react";
import { getAchievements } from "@/lib/content";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Card } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/shared/animated-counter";

const iconMap: Record<string, LucideIcon> = {
  trophy: Trophy,
  users: Users,
  mic: Mic,
  "git-branch": GitBranch,
};

export function Achievements() {
  const achievements = getAchievements();

  return (
    <section id="achievements" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Achievements"
          title="Milestones & Impact"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements.map((item, i) => {
            const Icon = iconMap[item.icon] || Trophy;
            const numericValue = parseInt(item.value) || 0;
            const suffix = item.value.replace(/[0-9]/g, "");

            return (
              <FadeIn key={item.id} delay={i * 0.1}>
                <Card hover className="text-center !p-6">
                  <Icon className="w-6 h-6 text-primary mx-auto mb-3" />
                  <p className="text-3xl font-bold text-text font-[family-name:var(--font-geist-sans)]">
                    {numericValue > 0 ? (
                      <AnimatedCounter end={numericValue} suffix={suffix} />
                    ) : (
                      item.value
                    )}
                  </p>
                  <p className="text-sm text-secondary mt-2">{item.label}</p>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
