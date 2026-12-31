import { Compass, HardHat, PackageCheck, Wrench } from "lucide-react";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

const PROCESS_STEPS = [
  {
    step: "01",
    icon: Compass,
    title: "Design & Engineering",
    description:
      "Site layout review, structural framing geometry, wind/load coordination, and modular bay planning.",
  },
  {
    step: "02",
    icon: Wrench,
    title: "Factory Fabrication",
    description:
      "Controlled cutting, welding, surface preparation, and bolt-hole alignment prior to shipping.",
  },
  {
    step: "03",
    icon: PackageCheck,
    title: "Kitted Dispatch",
    description:
      "Primary steel portal frames, roof trusses, fasteners, and insulated wall panels arrive sequenced for unloading.",
  },
  {
    step: "04",
    icon: HardHat,
    title: "On-Site Erection",
    description:
      "Rapid bolted assembly over prepared anchor foundations with clean exterior panel interlocking.",
  },
];

const ASSEMBLY_LAYERS = [
  "Insulated roof deck & ridge cap",
  "A-frame steel truss purlins",
  "Glazed bays & sandwich wall panels",
  "Primary blue steel portal frame",
];

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative flex min-h-svh w-full items-center px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-10 lg:py-20"
    >
      {/* Mobile-only subtle backdrop fade for legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-white/85 lg:hidden"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left column: Huge bold heading + 4 process step cards */}
        <div className="lg:col-span-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Exploded Assembly View
          </div>

          <h2
            id="process-heading"
            className="font-display text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[0.96] tracking-[-0.035em] text-ink"
          >
            Factory precision.
            <br />
            <span className="text-accent">Rapid erection.</span>
          </h2>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
            Scroll through the exploded low-poly structural model to inspect how
            primary steel framing, trusses, glazing, and insulated panels lock
            together cleanly on site.
          </p>

          <ol className="mt-6 space-y-3">
            {PROCESS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.step}
                  className="floating-card flex items-start gap-4 rounded-2xl p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold tracking-tight text-ink sm:text-lg">
                        <span className="mr-2 font-mono text-xs text-accent">
                          {item.step}
                        </span>
                        {item.title}
                      </h3>
                      <PlaceholderBadge label="DURATION" />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Right column: open stage for exploded 3D structural model + compact legend card */}
        <div className="hidden lg:col-span-6 lg:flex lg:min-h-[500px] lg:flex-col lg:justify-end">
          <div className="floating-card ml-auto max-w-xs rounded-2xl p-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
              Exploded Layers
            </p>
            <ul className="mt-2.5 space-y-1.5 text-xs text-ink-muted">
              {ASSEMBLY_LAYERS.map((layer, idx) => (
                <li key={layer} className="flex items-center gap-2">
                  <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-accent-soft font-mono text-[10px] font-bold text-accent">
                    {idx + 1}
                  </span>
                  <span>{layer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
