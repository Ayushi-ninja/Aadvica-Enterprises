import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { shouldRenderCard } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "About Us — Aadvica Enterprises",
  description:
    "Learn about Aadvica Enterprises, delivering prefabricated structures, interior fit-outs, fabrication, and civil construction.",
};

const PILLARS = [
  {
    title: "Prefabricated Precision",
    description:
      "Steel frames and insulated wall panels built in controlled shop conditions for consistent fit on site.",
  },
  {
    title: "Integrated Execution",
    description:
      "Civil foundations, structural fabrication, glazing, and interior finishes coordinated through one team.",
  },
  {
    title: "Practical Longevity",
    description:
      "Materials and detailing selected for site durability, maintainability, and clean future expansion.",
  },
];

export default function AboutPage() {
  const showPlaceholders = shouldRenderCard(false);

  return (
    <div className="flex min-h-svh flex-col bg-white blueprint-lines">
      <main className="flex-1 px-4 pb-20 pt-28 sm:px-8 sm:pt-32">
        <div className="mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            About Us
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink">
            Built with clarity,
            <br />
            <span className="text-accent">delivered with care.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Aadvica Enterprises brings prefabricated structures, interiors,
            metal and glass fabrication, and civil construction together under a
            single, accountable execution workflow.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="floating-card rounded-3xl p-6 sm:p-7"
              >
                <h2 className="font-display text-xl font-bold tracking-tight text-ink">
                  {pillar.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>

          {showPlaceholders && (
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { label: "Years of experience", badge: "PLACEHOLDER: YEARS" },
                { label: "Projects completed", badge: "PLACEHOLDER: COUNT" },
                { label: "Service regions", badge: "PLACEHOLDER: REGIONS" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="floating-card rounded-2xl border-dashed border-accent/30 p-5"
                >
                  <PlaceholderBadge label={stat.badge} />
                  <p className="mt-2 text-xs text-ink-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white hover:bg-accent-hover"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
