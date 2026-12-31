import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { shouldRenderCard } from "@/lib/placeholders";

const INTERIOR_ZONES = [
  { label: "Primary Workspace", badge: "AREA_A", verified: false },
  { label: "Flexible Bay Zone", badge: "AREA_B", verified: false },
  { label: "Utility & Services Core", badge: "AREA_CORE", verified: false },
];

const INTERIOR_PINS = [
  { label: "Work Zone", position: "lg:top-[36%] lg:left-[26%]" },
  { label: "Flex Bay", position: "lg:top-[58%] lg:left-[48%]" },
  { label: "Utility Core", position: "lg:top-[34%] lg:right-[14%]" },
];

export function InteriorSection() {
  const showLayoutCard = shouldRenderCard(false);

  return (
    <section
      id="interior"
      aria-labelledby="interior-heading"
      className="relative z-20 flex min-h-svh w-full items-center px-4 py-20 sm:px-8 sm:py-24"
    >
      {/* Mobile-only white backdrop scrim so text & pins stay crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-white/88 lg:hidden"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left column: eyebrow, bold heading, copy, and optional dev-only layout breakdown card */}
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            02 / Interior
          </p>

          <h2
            id="interior-heading"
            className="mt-3 font-display text-[clamp(2.2rem,4.8vw,3.65rem)] font-bold leading-[0.96] tracking-[-0.035em] text-ink"
          >
            Step inside.
            <br />
            Built to fit.
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
            Clear-span steel framing opens up the interior floorplate, allowing
            clean partitioning for offices, workshops, storage, and service
            cores without load-bearing clutter.
          </p>

          {/* Compact zone tags shown cleanly on mobile (and hidden card in production) */}
          <div className="mt-6 flex flex-wrap gap-2 lg:hidden">
            {INTERIOR_PINS.map((pin) => (
              <span
                key={pin.label}
                className="floating-card inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-ink"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {pin.label}
              </span>
            ))}
          </div>

          {/* Floating layout breakdown card (hidden automatically in production until verified) */}
          {showLayoutCard && (
            <div className="floating-card mt-6 max-w-sm rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-ink">
                  Layout <PlaceholderBadge label="UNIT_ID" />
                </span>
                <PlaceholderBadge label="TOTAL_AREA" />
              </div>

              <dl className="mt-4 divide-y divide-line text-xs">
                {INTERIOR_ZONES.map((zone) => (
                  <div
                    key={zone.label}
                    className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                  >
                    <dt className="text-ink-muted">{zone.label}</dt>
                    <dd>
                      <PlaceholderBadge label={zone.badge} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        {/* Right stage: unobstructed window for front-on zoomed 3D interior box view + subtle floating zone pins */}
        <div className="relative hidden lg:col-span-7 lg:block lg:min-h-[480px]">
          {INTERIOR_PINS.map((pin) => (
            <div
              key={pin.label}
              className={`floating-card absolute ${pin.position} inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold text-ink`}
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent ring-4 ring-accent/15"
              />
              {pin.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
