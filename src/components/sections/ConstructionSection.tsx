import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { shouldRenderCard } from "@/lib/placeholders";

const EXPLODED_LAYERS = [
  { name: "Roof Equipment", badge: "SPEC_01" },
  { name: "Roof Deck", badge: "SPEC_02" },
  { name: "Wall Envelope", badge: "SPEC_03" },
  { name: "Floor & Plinth", badge: "SPEC_04" },
];

const ASSEMBLY_CHECKS = [
  { label: "Floor cassette frame", progress: 100 },
  { label: "Insulated wall panels", progress: 100 },
  { label: "Glazed bay & mullions", progress: 100 },
  { label: "Roof deck & solar units", progress: 65 },
];

export function ConstructionSection() {
  const showBuildCard = shouldRenderCard(false);
  const showLayerBadges = shouldRenderCard(false);

  return (
    <section
      id="construction"
      aria-labelledby="construction-heading"
      className="relative z-20 flex min-h-svh w-full items-center px-4 py-20 sm:px-8 sm:py-24"
    >
      {/* Mobile-only white backdrop scrim so text & card stay crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-white/88 lg:hidden"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left stage (cols 1-5): unobstructed stage for exploded 3D box-placeholder model */}
        <div
          aria-hidden="true"
          className="hidden lg:col-span-5 lg:block lg:min-h-[480px]"
        />

        {/* Middle column (cols 6-8): single vertical column of non-overlapping layer labels + thin leader lines */}
        <div className="lg:col-span-3">
          <ol className="flex flex-col gap-3 lg:h-[380px] lg:justify-between lg:py-4">
            {EXPLODED_LAYERS.map((layer) => (
              <li
                key={layer.name}
                className="flex items-center gap-3"
              >
                {/* Thin horizontal leader line pointing toward the 3D layer on desktop */}
                <div
                  aria-hidden="true"
                  className="hidden shrink-0 items-center lg:flex"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span className="h-px w-8 bg-ink/35 xl:w-12" />
                </div>

                <div className="flex w-full items-center justify-between gap-2 rounded-xl bg-ink px-3.5 py-2 text-xs font-medium text-white shadow-sm">
                  <span className="truncate">{layer.name}</span>
                  {showLayerBadges && (
                    <span className="shrink-0 font-mono text-[10px] text-blue-300">
                      [{layer.badge}]
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Right column (cols 9-12): Eyebrow, bold heading, and floating assembly progress card */}
        <div className="lg:col-span-4">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            03 / Construction
          </p>

          <h2
            id="construction-heading"
            className="mt-3 font-display text-[clamp(2.1rem,4.5vw,3.35rem)] font-bold leading-[0.96] tracking-[-0.035em] text-ink"
          >
            Every layer,
            <br />
            built indoors.
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Steel framing, insulated cladding, and glazing arrive pre-verified
            from the factory floor for predictable bolted assembly on site.
          </p>

          {/* Floating build-stage card with segmented blue bars (dev only until verified) */}
          {showBuildCard && (
            <div className="floating-card mt-5 rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-ink">
                  Unit <PlaceholderBadge label="UNIT_ID" />
                </span>
                <PlaceholderBadge label="STAGE_BADGE" />
              </div>

              <div className="mt-4 space-y-3">
                {ASSEMBLY_CHECKS.map((item) => (
                  <div key={item.label}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-ink-muted">{item.label}</span>
                      <PlaceholderBadge label="PCT" />
                    </div>
                    <div
                      aria-hidden="true"
                      className="mt-1.5 grid grid-cols-20 gap-0.5"
                    >
                      {Array.from({ length: 20 }).map((_, idx) => {
                        const filled = ((idx + 1) / 20) * 100 <= item.progress;
                        return (
                          <span
                            key={idx}
                            className={`h-2 rounded-[2px] ${
                              filled ? "bg-accent" : "bg-slate-200"
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs">
                <span className="text-ink-muted">Factory checks passed</span>
                <PlaceholderBadge label="CHECKS_TOTAL" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
