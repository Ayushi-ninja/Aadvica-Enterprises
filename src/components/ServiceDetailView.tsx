import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Image as ImageIcon } from "lucide-react";
import type { ResolvedServiceContent } from "@/data/services";
import { SiteFooter } from "@/components/SiteFooter";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { shouldRenderCard } from "@/lib/placeholders";

interface ServiceDetailViewProps {
  content: ResolvedServiceContent;
}

export function ServiceDetailView({ content }: ServiceDetailViewProps) {
  const showPlaceholders = shouldRenderCard(false);

  return (
    <div className="flex min-h-svh flex-col bg-white blueprint-lines">
      <main className="flex-1 px-4 pb-20 pt-28 sm:px-8 sm:pt-32">
        <div className="mx-auto max-w-7xl">
          {/* 1. HERO */}
          <header className="max-w-3xl">
            <Link
              href={content.backHref}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {content.backLabel}
            </Link>

            <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              {content.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink">
              {content.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              {content.tagline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Request Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Browse All Services
              </Link>
            </div>
          </header>

          {/* 2. OVERVIEW */}
          <section
            aria-labelledby="overview-section-heading"
            className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <h2
                id="overview-section-heading"
                className="font-mono text-xs font-semibold uppercase tracking-widest text-accent"
              >
                Overview
              </h2>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight text-ink">
                Practical scope, built cleanly.
              </p>
            </div>
            <div className="floating-card rounded-3xl p-6 sm:p-8 lg:col-span-8">
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                {content.overview}
              </p>
              {showPlaceholders && (
                <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                  <PlaceholderBadge label="PLACEHOLDER: LEAD_TIME" />
                  <PlaceholderBadge label="PLACEHOLDER: SPEC_SHEET" />
                </div>
              )}
            </div>
          </section>

          {/* Optional related sub-services when viewing a category */}
          {content.subItems && content.subItems.length > 0 && (
            <section aria-labelledby="subitems-heading" className="mt-14">
              <h2
                id="subitems-heading"
                className="font-mono text-xs font-semibold uppercase tracking-widest text-accent"
              >
                Included Services
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {content.subItems.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="floating-card group flex flex-col justify-between rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
                  >
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-tight text-ink group-hover:text-accent">
                        {sub.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                        {sub.summary}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                      View service
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* 3. FEATURES */}
          <section aria-labelledby="features-heading" className="mt-14">
            <h2
              id="features-heading"
              className="font-mono text-xs font-semibold uppercase tracking-widest text-accent"
            >
              Features
            </h2>
            <p className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              What defines this scope
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {content.features.map((feature) => (
                <article
                  key={feature.title}
                  className="floating-card rounded-2xl p-5 sm:p-6"
                >
                  <CheckCircle2
                    className="h-5 w-5 text-accent"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* 4. PROCESS */}
          <section aria-labelledby="process-heading" className="mt-14">
            <h2
              id="process-heading"
              className="font-mono text-xs font-semibold uppercase tracking-widest text-accent"
            >
              Process
            </h2>
            <p className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              How we take it from brief to site
            </p>
            <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {content.process.map((item) => (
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

          {/* 5. GALLERY PLACEHOLDERS (shown when NEXT_PUBLIC_SHOW_PLACEHOLDERS=true) */}
          {showPlaceholders && (
            <section aria-labelledby="gallery-heading" className="mt-14">
              <div className="flex items-center justify-between gap-3">
                <h2
                  id="gallery-heading"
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
                    <PlaceholderBadge
                      label={`${content.slug.toUpperCase()}_IMG_0${slot}`}
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 6. FAQ */}
          <section aria-labelledby="faq-heading" className="mt-14">
            <h2
              id="faq-heading"
              className="font-mono text-xs font-semibold uppercase tracking-widest text-accent"
            >
              FAQ
            </h2>
            <p className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Common questions
            </p>
            <div className="mt-6 space-y-3">
              {content.faqs.map((faq) => (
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
            aria-labelledby="quote-cta-heading"
            className="mt-16 rounded-3xl bg-ink p-8 text-white sm:p-10"
          >
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <h2
                  id="quote-cta-heading"
                  className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
                >
                  Ready to plan {content.title.toLowerCase()}?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Share your site location and rough dimensions to get a
                  practical project estimate from Aadvica Enterprises.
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
