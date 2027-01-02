import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import { SiteFooter } from "@/components/SiteFooter";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { shouldRenderCard } from "@/lib/placeholders";

const hasPublishedPosts = BLOG_POSTS.some((post) => !post.isPlaceholder);

export const metadata: Metadata = {
  title: "Blogs — Aadvica Enterprises",
  description:
    "Guides and articles on prefabricated structures, modular buildings, interior fit-outs, fabrication, and civil works.",
  ...(hasPublishedPosts ? {} : { robots: { index: false, follow: false } }),
};

export default function BlogsPage() {
  const visiblePosts = BLOG_POSTS.filter((post) =>
    shouldRenderCard(!post.isPlaceholder)
  );

  return (
    <div className="flex min-h-svh flex-col bg-white blueprint-lines">
      <main className="flex-1 px-4 pb-20 pt-28 sm:px-8 sm:pt-32">
        <div className="mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Blogs
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink">
            Guides &amp;
            <br />
            <span className="text-accent">field notes.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Practical notes on planning prefabricated builds, selecting interior
            materials, and coordinating metal, glass, and civil work.
          </p>

          {visiblePosts.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {visiblePosts.map((post) => (
                <article
                  key={post.slug}
                  className="floating-card flex flex-col justify-between rounded-3xl p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                        {post.topic}
                      </span>
                      {post.isPlaceholder && (
                        <PlaceholderBadge label="PLACEHOLDER POST" />
                      )}
                    </div>

                    <h2 className="mt-4 font-display text-lg font-bold tracking-tight text-ink">
                      <Link
                        href={`/blogs/${post.slug}`}
                        className="hover:text-accent"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-line pt-4">
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                    >
                      Read article
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="floating-card mt-12 max-w-2xl rounded-3xl p-8">
              <h2 className="font-display text-xl font-bold tracking-tight text-ink">
                New articles are being prepared
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Check back soon for practical guides on modular construction,
                interiors, and site planning. In the meantime, explore our
                services or request a quote.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
              >
                Request Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
