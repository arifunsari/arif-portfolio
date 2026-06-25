import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { getProjects, getProjectBySlug } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="pt-28 pb-20 section-padding !pt-32">
      <div className="container-custom max-w-4xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-secondary hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        <div className="aspect-video rounded-[20px] bg-gradient-to-br from-primary/10 to-accent/10 border border-border mb-8 flex items-center justify-center">
          <span className="text-6xl font-bold text-primary/20">
            {project.title.charAt(0)}
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-text font-[family-name:var(--font-geist-sans)] mb-4">
          {project.title}
        </h1>
        <p className="text-lg text-secondary leading-relaxed mb-6">
          {project.longDescription}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.techStack.map((tech) => (
            <Badge key={tech} variant="primary">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex gap-3 mb-12">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              <Button variant="outline">
                <FaGithub size={16} />
                GitHub
              </Button>
            </a>
          )}
          {project.demo && project.demo !== "#" && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              <Button>
                <ExternalLink size={16} />
                Live Demo
              </Button>
            </a>
          )}
        </div>

        <div className="space-y-8">
          <Card>
            <h2 className="text-xl font-semibold text-text mb-3">Problem</h2>
            <p className="text-secondary leading-relaxed">{project.problem}</p>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold text-text mb-3">Solution</h2>
            <p className="text-secondary leading-relaxed">{project.solution}</p>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold text-text mb-3">Architecture</h2>
            <div className="rounded-[14px] bg-surface border border-border p-8 text-center">
              <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                {["Input", "Processing", "AI Model", "Output"].map((step, i) => (
                  <div key={step} className="flex items-center gap-4">
                    <div className="px-4 py-2 rounded-[12px] bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                      {step}
                    </div>
                    {i < 3 && (
                      <span className="hidden md:block text-secondary">&rarr;</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold text-text mb-3">Features</h2>
            <ul className="space-y-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-secondary text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold text-text mb-3">Challenges</h2>
            <ul className="space-y-2">
              {project.challenges.map((c) => (
                <li key={c} className="flex items-center gap-2 text-secondary text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {c}
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold text-text mb-3">Future Improvements</h2>
            <ul className="space-y-2">
              {project.futureImprovements.map((f) => (
                <li key={f} className="flex items-center gap-2 text-secondary text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
