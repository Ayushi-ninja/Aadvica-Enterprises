import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { shouldRenderCard } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Projects — Aadvica Enterprises",
  description:
    "Selected prefabricated structure, interior, fabrication, and civil construction projects by Aadvica Enterprises.",
};

const PROJECT_SLOTS = [
  { id: 1, badge: "PROJECT_01", sector: "SECTOR_01", location: "LOCATION_01" },
  { id: 2, badge: "PROJECT_02", sector: "SECTOR_02", location: "LOCATION_02" },
  { id: 3, badge: "PROJECT_03", sector: "SECTOR_03", location: "LOCATION_03" },
  { id: 4, badge: "PROJECT_04", sector: "SECTOR_04", location: "LOCATION_04" },
];

export default function ProjectsPage() {
  const showPlaceholders = shouldRenderCard(false);

  return (
    <div className="flex min-h-svh flex-col bg-white blueprint-lines">
      <main className="flex-1 px-4 pb-20 pt-28 sm:px-8 sm:pt-32">
        <div className="mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Projects
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink">
            Built work,
            <br />
            <span className="text-accent">on the ground.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Verified project case studies, site photography, and completed
            structure details are published here as they are approved for
            display.
          </p>

          {showPlaceholders ? (
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PROJECT_SLOTS.map((slot) => (
                <article
                  key={slot.id}
                  className="floating-card rounded-3xl border-dashed border-accent/30 p-6 sm:p-8"
                >
                  <div className="flex h-40 items-center justify-center rounded-2xl border border-dashed border-accent/25 bg-surface">
                    <PlaceholderBadge label={`IMAGE: ${slot.badge}`} />
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <PlaceholderBadge label={slot.badge} />
                    <PlaceholderBadge label={slot.sector} />
                  </div>
                  <p className="mt-3 text-xs text-ink-muted">
                    Location: <PlaceholderBadge label={slot.location} />
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="floating-card mt-12 max-w-2xl rounded-3xl p-8">
              <h2 className="font-display text-xl font-bold tracking-tight text-ink">
                Portfolio updates coming soon
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                We only publish verified, client-approved project photos and
                specifications. Contact us directly to request relevant
                references for your sector.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
              >
                Request references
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
