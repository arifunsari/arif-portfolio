"use client";

import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { navLinks, getProfile } from "@/lib/content";

export function Footer() {
  const profile = getProfile();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="container-custom section-padding !py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-lg font-bold text-text font-[family-name:var(--font-geist-sans)] mb-3">
              {profile.name}
            </h3>
            <p className="text-secondary text-sm leading-relaxed">
              AI Engineer & Data Scientist building intelligent systems for enterprise.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-text mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-secondary hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-text mb-4">Connect</h4>
            <div className="flex gap-3">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-[12px] border border-border text-secondary hover:text-text hover:border-primary/30 transition-all"
              >
                <FaGithub size={18} />
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-[12px] border border-border text-secondary hover:text-text hover:border-primary/30 transition-all"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href={profile.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="p-2.5 rounded-[12px] border border-border text-secondary hover:text-text hover:border-primary/30 transition-all"
              >
                <FaXTwitter size={18} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="p-2.5 rounded-[12px] border border-border text-secondary hover:text-text hover:border-primary/30 transition-all"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-secondary">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-secondary hover:text-primary transition-colors"
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
