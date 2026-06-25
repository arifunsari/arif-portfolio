import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { getBlogPosts, getBlogPostBySlug } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getBlogPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getBlogPosts()
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, 2);

  return (
    <div className="pt-28 pb-20 section-padding !pt-32">
      <article className="container-custom max-w-3xl">
        <Link
          href="/#blog"
          className="inline-flex items-center gap-2 text-sm text-secondary hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to Blog
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <Badge variant="accent">{post.category}</Badge>
          <span className="flex items-center gap-1 text-xs text-secondary">
            <Clock size={12} />
            {post.readingTime} min read
          </span>
          <span className="text-xs text-secondary">
            {formatDate(post.publishedAt)}
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-text font-[family-name:var(--font-geist-sans)] mb-6">
          {post.title}
        </h1>

        <div className="flex flex-wrap gap-2 mb-10">
          {post.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>

        <div className="prose prose-invert max-w-none">
          {post.content.split("\n\n").map((paragraph, i) => {
            if (paragraph.startsWith("## ")) {
              return (
                <h2 key={i} className="text-xl font-semibold text-text mt-8 mb-4">
                  {paragraph.replace("## ", "")}
                </h2>
              );
            }
            if (/^\d+\./.test(paragraph)) {
              const items = paragraph.split("\n");
              return (
                <ol key={i} className="list-decimal list-inside space-y-2 text-secondary mb-4">
                  {items.map((item, j) => (
                    <li key={j}>{item.replace(/^\d+\.\s*/, "")}</li>
                  ))}
                </ol>
              );
            }
            return (
              <p key={i} className="text-secondary leading-relaxed mb-4">
                {paragraph}
              </p>
            );
          })}
        </div>

        {related.length > 0 && (
          <div className="mt-16 pt-8 border-t border-border">
            <h3 className="text-lg font-semibold text-text mb-4">Related Articles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="p-4 rounded-[14px] border border-border bg-card hover:border-primary/30 transition-colors"
                >
                  <h4 className="text-sm font-medium text-text hover:text-primary transition-colors">
                    {r.title}
                  </h4>
                  <p className="text-xs text-secondary mt-1">{r.excerpt.slice(0, 80)}...</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
