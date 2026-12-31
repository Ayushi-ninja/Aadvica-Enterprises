import { Ruler, ShieldCheck, Thermometer, Wind } from "lucide-react";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

const SPECS = [
  {
    icon: Ruler,
    label: "Clear-Span Width",
    placeholder: "PLACEHOLDER: SPAN_RANGE",
    note: "Configured per bay load and column spacing requirements.",
  },
  {
    icon: ShieldCheck,
    label: "Primary Structural Steel",
    placeholder: "PLACEHOLDER: STEEL_GRADE",
    note: "Portal frame columns, rafters, and base anchor assemblies.",
  },
  {
    icon: Thermometer,
    label: "Wall & Roof Insulation",
    placeholder: "PLACEHOLDER: PANEL_CORE_MM",
    note: "Factory-bonded insulated sandwich panel envelope options.",
  },
  {
    icon: Wind,
    label: "Design Wind & Load Rating",
    placeholder: "PLACEHOLDER: LOAD_RATING",
    note: "Engineered to site-specific local building code standards.",
  },
];

export function SpecsSection() {
  return (
    <section
      id="specifications"
      aria-labelledby="specs-heading"
      className="relative flex min-h-svh w-full items-center px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-10 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-white/88 lg:hidden"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left stage reserved for translucent X-ray steel frame 3D view */}
        <div className="hidden lg:col-span-5 lg:flex lg:min-h-[460px] lg:flex-col lg:justify-end">
          <div className="floating-card max-w-xs rounded-2xl p-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
              Structural X-Ray Mode
            </p>
            <p className="mt-1.5 text-sm font-medium text-ink">
              Wall cladding turns translucent to highlight the primary blue
              steel portal frame and diagonal bracing.
            </p>
          </div>
        </div>

        {/* Right column: Huge bold heading + semantic spec list */}
        <div className="lg:col-span-7">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Technical Specifications
          </div>

          <h2
            id="specs-heading"
            className="font-display text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[0.96] tracking-[-0.035em] text-ink"
          >
            Engineered to
            <br />
            <span className="text-accent">verified code.</span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            All numeric specifications below are intentionally left as
            placeholders so you can insert certified engineering values from
            Aadvica Enterprises structural datasheets.
          </p>

          <dl className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {SPECS.map((spec) => {
              const Icon = spec.icon;
              return (
                <div
                  key={spec.label}
                  className="floating-card rounded-2xl p-4 sm:p-5"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <dt className="font-display text-base font-bold tracking-tight text-ink">
                      {spec.label}
                    </dt>
                  </div>
                  <dd className="mt-3">
                    <PlaceholderBadge label={spec.placeholder} />
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                      {spec.note}
                    </p>
                  </dd>
                </div>
              );
            })}
          </dl>

          <div className="mt-5 floating-card flex flex-col items-start justify-between gap-3 rounded-2xl p-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-ink">
                Need project-specific engineering drawings?
              </p>
              <p className="text-xs text-ink-muted">
                Request structural load calculations and bay layout PDFs.
              </p>
            </div>
            <PlaceholderBadge label="PLACEHOLDER: BROCHURE_LINK" />
          </div>
        </div>
      </div>
    </section>
  );
}
