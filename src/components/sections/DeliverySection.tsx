import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { shouldRenderCard } from "@/lib/placeholders";

const DELIVERY_SPECS = [
  { label: "Modules dispatched", badge: "MODULES_COUNT", verified: false },
  { label: "On-site crane window", badge: "CRANE_TIME", verified: false },
  { label: "Foundation readiness", badge: "FOUNDATION_TYPE", verified: false },
];

export function DeliverySection() {
  const showDispatchCard = shouldRenderCard(false);

  return (
    <section
      id="delivery"
      aria-labelledby="delivery-heading"
      className="relative z-20 flex min-h-svh w-full items-center px-4 py-20 sm:px-8 sm:py-24"
    >
      {/* Left-edge soft white gradient fade so text reads crisply over the top-down view */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-full bg-white/88 lg:w-[54%] lg:bg-gradient-to-r lg:from-white lg:via-white/95 lg:to-transparent"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left column: eyebrow, bold heading, copy, and optional dev-only dispatch summary card */}
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            04 / Delivery
          </p>

          <h2
            id="delivery-heading"
            className="mt-3 font-display text-[clamp(2.2rem,4.8vw,3.65rem)] font-bold leading-[0.96] tracking-[-0.035em] text-ink"
          >
            Delivered ready.
            <br />
            Set on site.
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
            Prefabricated modules travel directly to your prepared pad in
            sequenced truckloads, minimizing on-site disruption and keeping
            erection predictable.
          </p>

          {/* Floating dispatch summary card (hidden automatically in production until verified) */}
          {showDispatchCard && (
            <div className="floating-card mt-6 max-w-sm rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-ink">
                  Delivery Plan
                </span>
                <PlaceholderBadge label="SITE_ID" />
              </div>

              <dl className="mt-4 divide-y divide-line text-xs">
                {DELIVERY_SPECS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                  >
                    <dt className="text-ink-muted">{item.label}</dt>
                    <dd>
                      <PlaceholderBadge label={item.badge} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        {/* Right stage: open window for the top-down aerial route & box truck */}
        <div
          aria-hidden="true"
          className="hidden lg:col-span-7 lg:block lg:min-h-[480px]"
        />
      </div>
    </section>
  );
}
