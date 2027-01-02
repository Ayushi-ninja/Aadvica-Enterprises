import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { QuoteBanner } from "@/components/QuoteBanner";
import { IllustrativeArt } from "@/components/IllustrativeArt";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { SERVICE_CATEGORIES } from "@/data/services";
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
    <div className="flex min-h-svh flex-col bg-white">
      <PageHeroBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        eyebrow="About Us"
        title="Built with clarity, delivered with care."
        description="Aadvica Enterprises brings prefabricated structures, interiors, metal and glass fabrication, and civil construction together under a single, accountable execution workflow."
        artVariant="prefabricated"
      />

      <main className="flex-1">
        {/* Alternating image & text section */}
        <section className="bg-white py-16 px-4 sm:px-8">
          <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <IllustrativeArt variant="civil" className="h-64 w-full sm:h-72" />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600">
                Our Approach
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Coordinated planning from foundation to finish
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Rather than splitting structural work, interiors, and facade fabrication across disconnected vendors, every scope is mapped into one clear sequence before fabrication begins.
              </p>
              <Link
                href="/services"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:underline"
              >
                Explore our services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Pillars (Light Grey) */}
        <section className="bg-slate-50 py-16 px-4 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {PILLARS.map((pillar) => (
                <article
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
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
                    className="rounded-2xl border border-dashed border-accent/30 bg-white p-5"
                  >
                    <PlaceholderBadge label={stat.badge} />
                    <p className="mt-2 text-xs text-ink-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Related services */}
        <section className="bg-white py-16 px-4 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600">
              Related Services
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICE_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/services/${cat.slug}`}
                  className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-amber-400"
                >
                  <h3 className="font-display text-base font-semibold text-ink">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {cat.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <QuoteBanner />
      <SiteFooter />
    </div>
  );
}
