import { ArrowDown, ArrowRight, Box, MapPin } from "lucide-react";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { shouldRenderCard } from "@/lib/placeholders";

const OVERVIEW_STATS = [
  { label: "Order to handover", badge: "PLACEHOLDER: TIMELINE", verified: false },
  { label: "Structural rating", badge: "PLACEHOLDER: RATING", verified: false },
  { label: "Structures delivered", badge: "PLACEHOLDER: COUNT", verified: false },
];

export function OverviewSection() {
  const visibleStats = OVERVIEW_STATS.filter((stat) =>
    shouldRenderCard(stat.verified)
  );
  const showUnitPill = shouldRenderCard(false);
  const showSitePlanCard = shouldRenderCard(false);

  return (
    <section
      id="overview"
      aria-labelledby="overview-h1"
      className="relative flex min-h-svh w-full flex-col justify-between px-4 pb-8 pt-24 sm:px-8 sm:pb-10 sm:pt-28"
    >
      {/* Single real H1 for screen readers and SEO */}
      <h1 id="overview-h1" className="sr-only">
        Modular Structures — Aadvica Enterprises Prefabricated Steel Buildings
      </h1>

      {/* Eyebrow above top headline (behind or subtle) */}
      <div className="relative z-[5] mx-auto flex w-full max-w-7xl flex-col items-center text-center">
        <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          Prefabricated Steel Structures
        </p>

        {/* TOP HEADLINE LINE: z-[5] sits BEHIND the transparent z-10 3D Canvas */}
        <p
          aria-hidden="true"
          className="mt-2 select-none font-display text-[clamp(3.6rem,15.5vw,12.5rem)] font-bold leading-[0.82] tracking-[-0.055em] text-ink"
        >
          Modular
        </p>
      </div>

      {/* Middle 3-column architectural band: Left rail | Open 3D Stage | Right rail */}
      <div className="relative z-20 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 py-6 md:grid-cols-12 md:py-0">
        {/* Left rail */}
        <div className="md:col-span-3">
          <p className="font-display text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">
            Engineered indoors,
            <br />
            assembled on site.
          </p>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-ink-muted sm:text-sm">
            Factory-fabricated steel frames and insulated enclosures built for
            predictable timelines and clean site installation.
          </p>
          <a
            href="#construction"
            className="mt-5 inline-flex items-center gap-3 text-xs font-semibold text-ink transition-colors hover:text-accent sm:text-sm"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white shadow-sm">
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </span>
            Explore the structure
          </a>
        </div>

        {/* Center stage: transparent window for 3D box-placeholder model + floating status pill */}
        <div
          className={`relative flex min-h-[210px] items-start justify-end md:min-h-[300px] ${
            visibleStats.length > 0 ? "md:col-span-6" : "md:col-span-9"
          }`}
        >
          {showUnitPill && (
            <div className="floating-card inline-flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-white">
                <Box className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="text-left">
                <p className="font-display text-xs font-bold text-ink">
                  Unit <PlaceholderBadge label="CODE" />
                </p>
                <p className="text-[11px] text-ink-muted">
                  Box placeholder · <PlaceholderBadge label="STATUS" />
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right rail: 3 [PLACEHOLDER] metric callouts (dev only until verified) */}
        {visibleStats.length > 0 && (
          <div className="flex flex-row flex-wrap gap-4 md:col-span-3 md:flex-col md:items-end md:gap-5 md:text-right">
            {visibleStats.map((stat) => (
              <div key={stat.label} className="min-w-[130px]">
                <PlaceholderBadge label={stat.badge} />
                <p className="mt-1 text-xs text-ink-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* BOTTOM HEADLINE LINE: z-20 sits IN FRONT OF the transparent z-10 3D Canvas */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-center">
        <p
          aria-hidden="true"
          className="pointer-events-none select-none text-center font-display text-[clamp(3.3rem,14.5vw,11.5rem)] font-bold leading-[0.82] tracking-[-0.055em] text-ink"
        >
          Structures
        </p>

        {/* Bottom-left floating site footprint card (dev only until verified) */}
        <div
          className={`mt-4 flex w-full items-end gap-4 sm:mt-0 ${
            showSitePlanCard ? "justify-between" : "justify-end"
          }`}
        >
          {showSitePlanCard && (
            <div className="floating-card w-full max-w-[230px] rounded-2xl p-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-ink">Site Plan</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent">
                  View <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-2 flex h-14 items-center justify-center rounded-xl border border-dashed border-accent/30 bg-surface">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-muted">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <PlaceholderBadge label="SITE_MAP" />
                </span>
              </div>
            </div>
          )}

          <span className="hidden font-mono text-[11px] uppercase tracking-widest text-ink-muted sm:inline">
            Scroll to explore ↓
          </span>
        </div>
      </div>
    </section>
  );
}
