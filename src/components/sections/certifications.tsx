"use client";

import { motion } from "framer-motion";
import { ExternalLink, Award } from "lucide-react";
import { getCertifications } from "@/lib/content";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Card } from "@/components/ui/card";

export function Certifications() {
  const certifications = getCertifications();

  return (
    <section id="certifications" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Certifications"
          title="Credentials & Certifications"
          description="Validated expertise across AI, cloud, and data science platforms."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <FadeIn key={cert.id} delay={i * 0.1}>
              <motion.div whileHover={{ y: -4 }}>
                <Card hover className="text-center h-full">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-[14px] bg-primary/10 flex items-center justify-center">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-sm font-semibold text-text mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-primary mb-1">{cert.issuer}</p>
                  <p className="text-xs text-secondary mb-4">{cert.date}</p>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-accent hover:text-accent/80 transition-colors"
                    >
                      View Certificate
                      <ExternalLink size={12} />
                    </a>
                  )}
                </Card>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
