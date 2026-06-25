"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map((l) => l.href.slice(1));
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(`#${id}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled ? "py-3 glass shadow-lg" : "py-5 bg-transparent"
        )}
      >
        <nav className="container-custom flex items-center justify-between" aria-label="Main navigation">
          <button
            onClick={() => scrollTo("#home")}
            className="text-lg font-bold text-text font-[family-name:var(--font-geist-sans)] hover:text-primary transition-colors"
          >
            AA<span className="text-primary">.</span>
          </button>

          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => scrollTo(link.href)}
                  className={cn(
                    "px-3 py-2 text-sm rounded-[12px] transition-all duration-200",
                    activeSection === link.href
                      ? "text-primary bg-primary/10"
                      : "text-secondary hover:text-text hover:bg-surface/50"
                  )}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => scrollTo("#contact")}
              className="px-5 py-2 text-sm font-medium bg-primary text-white rounded-[14px] hover:bg-primary/90 transition-colors"
            >
              Hire Me
            </button>
          </div>

          <button
            className="md:hidden p-2 text-text"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-40 pt-20 glass md:hidden"
          >
            <ul className="flex flex-col items-center gap-2 p-6">
              {navLinks.map((link) => (
                <li key={link.href} className="w-full">
                  <button
                    onClick={() => scrollTo(link.href)}
                    className={cn(
                      "w-full px-4 py-3 text-left text-base rounded-[14px] transition-colors",
                      activeSection === link.href
                        ? "text-primary bg-primary/10"
                        : "text-secondary hover:text-text"
                    )}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
