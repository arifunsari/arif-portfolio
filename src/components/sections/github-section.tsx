"use client";

import { useEffect, useState } from "react";
import { Star, GitFork, Users } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getProfile } from "@/lib/content";

interface GitHubData {
  publicRepos: number;
  followers: number;
  following: number;
  totalStars: number;
  topLanguages: { name: string; percentage: number }[];
  pinnedRepos: { name: string; description: string; stars: number; language: string }[];
}

export function GitHubSection() {
  const profile = getProfile();
  const [data, setData] = useState<GitHubData | null>(null);

  useEffect(() => {
    fetch("/api/github")
      .then((res) => res.json())
      .then(setData)
      .catch(() => null);
  }, []);

  const fallback: GitHubData = {
    publicRepos: 25,
    followers: 150,
    following: 80,
    totalStars: 120,
    topLanguages: [
      { name: "Python", percentage: 65 },
      { name: "TypeScript", percentage: 20 },
      { name: "Jupyter Notebook", percentage: 10 },
      { name: "Other", percentage: 5 },
    ],
    pinnedRepos: [
      { name: "ai-purchase-order", description: "AI-powered PO automation system", stars: 45, language: "Python" },
      { name: "rag-chatbot", description: "Multi-document RAG chat application", stars: 32, language: "Python" },
      { name: "langgraph-agents", description: "Multi-agent orchestration with LangGraph", stars: 28, language: "Python" },
    ],
  };

  const gh = data || fallback;

  return (
    <section id="github" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="GitHub"
          title="Open Source Activity"
          description="Contributing to the AI and data science community."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { icon: FaGithub, label: "Repositories", value: gh.publicRepos },
            { icon: Star, label: "Total Stars", value: gh.totalStars },
            { icon: Users, label: "Followers", value: gh.followers },
            { icon: GitFork, label: "Following", value: gh.following },
          ].map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1}>
              <Card className="text-center !p-4">
                <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-text">{stat.value}</p>
                <p className="text-xs text-secondary mt-1">{stat.label}</p>
              </Card>
            </FadeIn>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <FadeIn delay={0.2}>
            <Card>
              <h3 className="text-sm font-semibold text-text mb-4">Top Languages</h3>
              <div className="space-y-3">
                {gh.topLanguages.map((lang) => (
                  <div key={lang.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-secondary">{lang.name}</span>
                      <span className="text-xs text-secondary">{lang.percentage}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-surface overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                        style={{ width: `${lang.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-text">Pinned Repositories</h3>
              {gh.pinnedRepos.map((repo) => (
                <Card key={repo.name} hover className="!p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-primary">{repo.name}</h4>
                      <p className="text-xs text-secondary mt-1">{repo.description}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 ml-4">
                      <Badge>{repo.language}</Badge>
                      <span className="flex items-center gap-1 text-xs text-secondary">
                        <Star size={12} />
                        {repo.stars}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
              >
                <FaGithub size={16} />
                View Full Profile
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
