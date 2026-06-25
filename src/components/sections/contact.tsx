"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, Copy, MapPin, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { getProfile } from "@/lib/content";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

export function Contact() {
  const profile = getProfile();
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactForm) => {
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to send");
      setSubmitted(true);
      reset();
      setTimeout(() => setSubmitted(false), 5000);
    } catch {
      setError("Failed to send message. Please try emailing directly.");
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section-padding bg-surface/30">
      <div className="container-custom">
        <SectionHeading
          label="Contact"
          title="Let's Work Together"
          description="Have a project in mind or want to discuss AI solutions? Reach out."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          <FadeIn direction="right" className="lg:col-span-2">
            <div className="space-y-6">
              <Card className="!p-5">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-secondary">Email</p>
                    <p className="text-sm text-text">{profile.email}</p>
                  </div>
                  <button
                    onClick={copyEmail}
                    aria-label="Copy email"
                    className="ml-auto p-2 rounded-[10px] text-secondary hover:text-primary transition-colors"
                  >
                    {copied ? <CheckCircle size={16} className="text-success" /> : <Copy size={16} />}
                  </button>
                </div>
              </Card>

              <Card className="!p-5">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-secondary">Location</p>
                    <p className="text-sm text-text">{profile.location}</p>
                  </div>
                </div>
              </Card>

              <div className="flex gap-3">
                {[
                  { icon: FaGithub, href: profile.social.github, label: "GitHub" },
                  { icon: FaLinkedin, href: profile.social.linkedin, label: "LinkedIn" },
                  { icon: FaXTwitter, href: profile.social.twitter, label: "Twitter" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-3 rounded-[14px] border border-border text-secondary hover:text-text hover:border-primary/30 transition-all"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2} className="lg:col-span-3">
            <Card>
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-12"
                  >
                    <CheckCircle className="w-12 h-12 text-success mb-4" />
                    <p className="text-lg font-semibold text-text">Message Sent!</p>
                    <p className="text-sm text-secondary mt-1">I&apos;ll get back to you soon.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Input placeholder="Your Name" {...register("name")} />
                        {errors.name && (
                          <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>
                        )}
                      </div>
                      <div>
                        <Input placeholder="Your Email" type="email" {...register("email")} />
                        {errors.email && (
                          <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>
                        )}
                      </div>
                    </div>
                    <div>
                      <Input placeholder="Subject" {...register("subject")} />
                      {errors.subject && (
                        <p className="text-xs text-red-400 mt-1">{errors.subject.message}</p>
                      )}
                    </div>
                    <div>
                      <Textarea placeholder="Your Message" {...register("message")} />
                      {errors.message && (
                        <p className="text-xs text-red-400 mt-1">{errors.message.message}</p>
                      )}
                    </div>
                    {error && <p className="text-xs text-red-400">{error}</p>}
                    <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                      <Send size={16} />
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </Card>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
