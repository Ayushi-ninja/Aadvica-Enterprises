import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Image as ImageIcon } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { SiteFooter } from "@/components/SiteFooter";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { shouldRenderCard } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Services — Aadvica Enterprises",
  description:
    "Explore prefabricated structures, interior fit-outs, metal and glass fabrication, and civil construction services by Aadvica Enterprises.",
};

const CORE_FEATURES = [
  {
    title: "Modular Steel Engineering",
    description:
      "Shop-prepared framing and enclosures built for clean bolting and predictable on-site assembly.",
  },
  {
    title: "Coordinated Interiors",
    description:
      "Kitchens, ceilings, partitions, flooring, and finishes aligned under one execution plan.",
  },
  {
    title: "Custom Fabrication",
    description:
      "Precision ACP cladding, stainless steel, mild steel, aluminium, and toughened glass work.",
  },
  {
    title: "Foundations & Civil Readiness",
    description:
      "Level slabs, plinth beams, and masonry prepared to integrate smoothly with prefabricated builds.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Discovery & Site Check",
    description:
      "We gather plot dimensions, access conditions, and intended space usage.",
  },
  {
    step: "02",
    title: "Scope & Proposal",
    description:
      "Layouts, material options, and practical execution phases are shared clearly.",
  },
  {
    step: "03",
    title: "Fabrication & Prep",
    description:
      "Off-site fabrication and on-site civil preparation run smoothly in sequence.",
  },
  {
    step: "04",
    title: "Assembly & Handover",
    description:
      "On-site erection, interior finishing, alignment checks, and final walkthrough.",
  },
];

const SERVICES_FAQS = [
  {
    question: "Can I combine prefabricated structures with interior fit-outs?",
    answer:
      "Yes. You can book a standalone discipline or combine civil foundations, prefabricated structures, fabrication, and complete interiors under one scope.",
  },
  {
    question: "Do you take on commercial as well as residential projects?",
    answer:
      "Yes. We scope structures and fit-outs for homes, cottages, cafes, resorts, offices, warehouses, and custom site enclosures.",
  },
  {
    question: "How do I request a project estimate?",
    answer:
      "Submit your site location, approximate dimensions, and selected service on our Contact page to receive a tailored quotation.",
  },
];

export default function ServicesPage() {
  const showPlaceholders = shouldRenderCard(false);

  return (
    <div className="flex min-h-svh flex-col bg-white blueprint-lines">
      <main className="flex-1 px-4 pb-20 pt-28 sm:px-8 sm:pt-32">
        <div className="mx-auto max-w-7xl">
          {/* 1. HERO */}
          <header className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Services
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink">
              Every discipline,
              <br />
              <span className="text-accent">under one roof.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              From modular prefabricated buildings to complete interiors,
              structural fabrication, and site civil works.
            </p>
            <div className="mt-7">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Request Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </header>

          {/* 2. OVERVIEW + SERVICE CATEGORIES */}
          <section aria-labelledby="services-overview-heading" className="mt-14">
            <h2
              id="services-overview-heading"
              className="font-mono text-xs font-semibold uppercase tracking-widest text-accent"
            >
              Overview
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Aadvica Enterprises organizes its execution into four connected
              divisions so structural engineering, interior finishes, and site
              work stay aligned from initial brief to final handover.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {SERVICE_CATEGORIES.map((category) => (
                <article
                  key={category.slug}
                  className="floating-card flex flex-col justify-between rounded-3xl p-6 sm:p-8"
                >
                  <div>
                    <Link
                      href={`/services/${category.slug}`}
                      className="font-display text-2xl font-bold tracking-tight text-ink hover:text-accent"
                    >
                      {category.name}
                    </Link>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {category.description}
                    </p>

                    {category.items.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {category.items.map((item) => (
                          <li key={item.slug}>
                            <Link
                              href={`/services/${item.slug}`}
                              className="inline-block rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 border-t border-line pt-4">
                    <Link
                      href={`/services/${category.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                    >
                      Explore {category.shortName}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 3. FEATURES */}
          <section aria-labelledby="services-features-heading" className="mt-16">
            <h2
              id="services-features-heading"
              className="font-mono text-xs font-semibold uppercase tracking-widest text-accent"
            >
              Features
            </h2>
            <p className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Built for coordinated delivery
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CORE_FEATURES.map((feat) => (
                <article
                  key={feat.title}
                  className="floating-card rounded-2xl p-6"
                >
                  <CheckCircle2
                    className="h-5 w-5 text-accent"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-ink">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {feat.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* 4. PROCESS */}
          <section aria-labelledby="services-process-heading" className="mt-16">
            <h2
              id="services-process-heading"
              className="font-mono text-xs font-semibold uppercase tracking-widest text-accent"
            >
              Process
            </h2>
            <p className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              From site brief to handover
            </p>
            <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="floating-card rounded-2xl p-5"
                >
                  <span className="font-mono text-xs font-bold text-accent">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* 5. GALLERY PLACEHOLDERS */}
          {showPlaceholders && (
            <section aria-labelledby="services-gallery-heading" className="mt-16">
              <div className="flex items-center justify-between gap-3">
                <h2
                  id="services-gallery-heading"
                  className="font-mono text-xs font-semibold uppercase tracking-widest text-accent"
                >
                  Gallery
                </h2>
                <PlaceholderBadge label="PLACEHOLDER: PHOTOS" />
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[1, 2, 3].map((slot) => (
                  <div
                    key={slot}
                    className="floating-card flex h-44 flex-col items-center justify-center gap-2 rounded-2xl border-dashed border-accent/30 bg-surface"
                  >
                    <ImageIcon
                      className="h-6 w-6 text-accent/60"
                      aria-hidden="true"
                    />
                    <PlaceholderBadge label={`SERVICES_IMG_0${slot}`} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 6. FAQ */}
          <section aria-labelledby="services-faq-heading" className="mt-16">
            <h2
              id="services-faq-heading"
              className="font-mono text-xs font-semibold uppercase tracking-widest text-accent"
            >
              FAQ
            </h2>
            <p className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Common questions
            </p>
            <div className="mt-6 space-y-3">
              {SERVICES_FAQS.map((faq) => (
                <details
                  key={faq.question}
                  className="floating-card group rounded-2xl p-5"
                >
                  <summary className="cursor-pointer list-none font-display text-base font-bold tracking-tight text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                    <span className="flex items-center justify-between gap-4">
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className="text-lg font-normal text-accent transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* 7. QUOTE CTA */}
          <section
            aria-labelledby="services-quote-heading"
            className="mt-16 rounded-3xl bg-ink p-8 text-white sm:p-10"
          >
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <h2
                  id="services-quote-heading"
                  className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
                >
                  Need a tailored project quote?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Tell us about your site and preferred services to get started
                  with Aadvica Enterprises.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Request Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
