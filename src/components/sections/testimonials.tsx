"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { getTestimonials } from "@/lib/content";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Card } from "@/components/ui/card";

export function Testimonials() {
  const testimonials = getTestimonials();
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="section-padding bg-surface/30">
      <div className="container-custom">
        <SectionHeading
          label="Testimonials"
          title="What People Say"
          description="Feedback from mentors, students, and colleagues."
        />

        <FadeIn>
          <div className="max-w-2xl mx-auto relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="text-center !p-8 md:!p-12">
                  <Quote className="w-8 h-8 text-primary/30 mx-auto mb-6" />
                  <p className="text-secondary text-lg leading-relaxed italic mb-6">
                    &ldquo;{testimonials[current].content}&rdquo;
                  </p>
                  <div>
                    <p className="text-text font-semibold">{testimonials[current].name}</p>
                    <p className="text-sm text-primary">{testimonials[current].role}</p>
                    <p className="text-xs text-secondary">{testimonials[current].company}</p>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="p-2 rounded-full border border-border text-secondary hover:text-text hover:border-primary/30 transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === current ? "bg-primary" : "bg-border"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="p-2 rounded-full border border-border text-secondary hover:text-text hover:border-primary/30 transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
