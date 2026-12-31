import { Building2, Factory, Home, Warehouse } from "lucide-react";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

const SOLUTIONS = [
  {
    icon: Factory,
    title: "Industrial & PEB Sheds",
    description:
      "Clear-span steel portal frames engineered for manufacturing floors, fabrication bays, and heavy-duty equipment shelters.",
    specLabel: "Span capacity",
  },
  {
    icon: Warehouse,
    title: "Warehouses & Logistics",
    description:
      "Rapid-erection storage enclosures designed for racking clearance, insulated cladding, and expandable side-bay modules.",
    specLabel: "Height range",
  },
  {
    icon: Building2,
    title: "Modular Site Offices",
    description:
      "Insulated panel office cabins and control rooms delivered ready for glazing, electrical routing, and interior fit-outs.",
    specLabel: "Module footprint",
  },
  {
    icon: Home,
    title: "Custom Prefab Enclosures",
    description:
      "Tailored steel-and-panel structures for commercial pavilions, utility rooms, and scalable multi-bay extensions.",
    specLabel: "Panel thickness",
  },
];

export function SolutionsSection() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="relative flex min-h-svh w-full items-center px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-10 lg:py-20"
    >
      {/* Mobile-only subtle backdrop fade for legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-white/85 lg:hidden"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left stage reserved for the persistent 3D structure (slides left + snaps extension bay locked) */}
        <div className="hidden lg:col-span-5 lg:flex lg:min-h-[460px] lg:flex-col lg:justify-end">
          <div className="floating-card max-w-xs rounded-2xl p-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
              Modular Bay Expansion
            </p>
            <p className="mt-1.5 text-sm font-medium text-ink">
              Secondary extension bay docks onto the primary portal frame
              without rebuilding the core structure.
            </p>
          </div>
        </div>

        {/* Right column: Huge bold heading + 4 compact floating solution cards */}
        <div className="lg:col-span-7">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Structure Systems
          </div>

          <h2
            id="solutions-heading"
            className="font-display text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[0.96] tracking-[-0.035em] text-ink"
          >
            Built to match
            <br />
            <span className="text-accent">your footprint.</span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Every Aadvica Enterprises structure pairs factory-cut steel framing
            with precision-fit wall and roof panels, allowing clean phased
            expansion as your operations grow.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {SOLUTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  data-solution-card
                  className="floating-card flex flex-col justify-between rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-line pt-2.5 text-xs">
                    <span className="text-ink-muted">{item.specLabel}</span>
                    <PlaceholderBadge label="PLACEHOLDER" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
