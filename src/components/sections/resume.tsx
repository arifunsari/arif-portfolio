"use client";

import { Download, FileText } from "lucide-react";
import { getProfile } from "@/lib/content";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function Resume() {
  const profile = getProfile();

  return (
    <section id="resume" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Resume"
          title="Download My Resume"
          description="Get a detailed overview of my experience, skills, and projects."
        />

        <FadeIn>
          <Card className="max-w-2xl mx-auto text-center !p-10">
            <div className="w-20 h-20 mx-auto mb-6 rounded-[18px] bg-primary/10 flex items-center justify-center">
              <FileText className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-text mb-2">
              {profile.name} — Resume
            </h3>
            <p className="text-secondary text-sm mb-8 max-w-md mx-auto">
              AI Engineer & Data Scientist with expertise in LLMs, RAG, and enterprise automation.
              3+ years of experience building production AI systems.
            </p>
            <Button
              size="lg"
              onClick={() => window.open(profile.resumeUrl, "_blank")}
            >
              <Download size={18} />
              Download PDF
            </Button>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
