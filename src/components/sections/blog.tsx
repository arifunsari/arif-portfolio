"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { getBlogPosts, blogCategories } from "@/lib/content";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export function Blog() {
  const posts = getBlogPosts();
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    if (category === "All") return posts;
    return posts.filter((p) => p.category === category);
  }, [posts, category]);

  return (
    <section id="blog" className="section-padding bg-surface/30">
      <div className="container-custom">
        <SectionHeading
          label="Blog"
          title="Insights & Articles"
          description="Thoughts on AI engineering, LLMs, and building production systems."
        />

        <FadeIn>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-sm rounded-full transition-all duration-200 ${
                  category === cat
                    ? "bg-primary text-white"
                    : "bg-card text-secondary border border-border hover:border-primary/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 0.1}>
              <Card hover className="flex flex-col h-full group">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="accent">{post.category}</Badge>
                  <span className="flex items-center gap-1 text-xs text-secondary">
                    <Clock size={12} />
                    {post.readingTime} min read
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-text mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-secondary leading-relaxed mb-4 flex-1">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {post.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-xs text-secondary">
                    {formatDate(post.publishedAt)}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors"
                  >
                    Read More
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
