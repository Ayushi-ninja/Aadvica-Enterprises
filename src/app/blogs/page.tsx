import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { shouldRenderCard } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Blogs — Aadvica Enterprises",
  description:
    "Guides and articles on prefabricated structures, modular buildings, interior fit-outs, fabrication, and civil works.",
};

const BLOG_SLOTS = [
  { id: 1, badge: "POST_01", topic: "PREFABRICATED" },
  { id: 2, badge: "POST_02", topic: "INTERIORS" },
  { id: 3, badge: "POST_03", topic: "FABRICATION" },
];

export default function BlogsPage() {
  const showPlaceholders = shouldRenderCard(false);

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

          {showPlaceholders ? (
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {BLOG_SLOTS.map((post) => (
                <article
                  key={post.id}
                  className="floating-card rounded-3xl border-dashed border-accent/30 p-6"
                >
                  <PlaceholderBadge label={post.topic} />
                  <h2 className="mt-4 font-display text-lg font-bold text-ink">
                    <PlaceholderBadge label={post.badge} />
                  </h2>
                  <p className="mt-2 text-xs text-ink-muted">
                    Draft article slot — visible only when{" "}
                    <code>NEXT_PUBLIC_SHOW_PLACEHOLDERS=true</code>.
                  </p>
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
                services or send an enquiry.
              </p>
              <Link
                href="/services"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
              >
                Browse services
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
