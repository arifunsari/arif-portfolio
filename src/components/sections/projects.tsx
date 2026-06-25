"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ExternalLink, FileText } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { getProjects, projectFilters } from "@/lib/content";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export function Projects() {
  const projects = getProjects();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesFilter =
        filter === "All" || p.categories.includes(filter);
      const matchesSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.techStack.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      return matchesFilter && matchesSearch;
    });
  }, [projects, filter, search]);

  return (
    <section id="projects" className="section-padding bg-surface/30">
      <div className="container-custom">
        <SectionHeading
          label="Projects"
          title="Featured Work"
          description="Production AI systems and data science projects with real business impact."
        />

        <FadeIn>
          <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-3xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
              <Input
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {projectFilters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 text-sm rounded-full transition-all duration-200 ${
                  filter === f
                    ? "bg-primary text-white"
                    : "bg-card text-secondary border border-border hover:border-primary/30"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.1}>
              <Card hover className="flex flex-col h-full group">
                <div className="aspect-video rounded-[14px] bg-gradient-to-br from-primary/10 to-accent/10 border border-border mb-4 flex items-center justify-center overflow-hidden">
                  <span className="text-4xl font-bold text-primary/30 group-hover:text-primary/50 transition-colors">
                    {project.title.charAt(0)}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-text mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-secondary leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <Badge key={tech} variant="primary">
                      {tech}
                    </Badge>
                  ))}
                  {project.techStack.length > 4 && (
                    <Badge>+{project.techStack.length - 4}</Badge>
                  )}
                </div>

                <div className="flex gap-2 pt-4 border-t border-border">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 transition-colors"
                  >
                    <FileText size={14} />
                    Case Study
                  </Link>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-secondary hover:text-text transition-colors ml-auto"
                    >
                      <FaGithub size={14} />
                      GitHub
                    </a>
                  )}
                  {project.demo && project.demo !== "#" && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-secondary hover:text-text transition-colors"
                    >
                      <ExternalLink size={14} />
                      Demo
                    </a>
                  )}
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-secondary mt-8">
            No projects match your search.
          </p>
        )}
      </div>
    </section>
  );
}
