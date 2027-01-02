import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BLOG_POSTS, getBlogPost } from "@/data/blogs";
import { SiteFooter } from "@/components/SiteFooter";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} — Aadvica Enterprises`,
    description: post.excerpt,
    ...(post.isPlaceholder
      ? { robots: { index: false, follow: false } }
      : {}),
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <div className="flex min-h-svh flex-col bg-white blueprint-lines">
      <main className="flex-1 px-4 pb-20 pt-28 sm:px-8 sm:pt-32">
        <article className="mx-auto max-w-3xl">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Blogs
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
              {post.topic}
            </span>
            {post.isPlaceholder && (
              <PlaceholderBadge label="PLACEHOLDER POST" />
            )}
          </div>

          <h1 className="mt-3 font-display text-[clamp(2.15rem,5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-ink">
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {post.excerpt}
          </p>

          {post.isPlaceholder && (
            <p className="mt-5 rounded-2xl border border-dashed border-accent/40 bg-accent-soft/60 px-4 py-3 text-xs text-ink-muted">
              Sample placeholder article for layout preview. Replace or remove
              before publishing final editorial content.
            </p>
          )}

          <div className="floating-card mt-8 space-y-6 rounded-3xl p-6 sm:p-8">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                  {section.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-3xl bg-ink p-7 text-white sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight">
                Planning a project?
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Share your requirements to get a tailored estimate.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover sm:mt-0"
            >
              Request Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
