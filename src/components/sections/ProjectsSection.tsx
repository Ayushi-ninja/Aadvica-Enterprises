import { shouldRenderCard } from "@/lib/placeholders";

const PROJECT_SLOTS = [
  { id: 1, title: "Project Slot 01", badge: "PROJECT_01", sector: "SECTOR_01" },
  { id: 2, title: "Project Slot 02", badge: "PROJECT_02", sector: "SECTOR_02" },
];

const CERT_SLOTS = [
  { id: 1, label: "Quality Certification", badge: "CERT_01" },
  { id: 2, label: "Structural Compliance", badge: "CERT_02" },
];

export function ProjectsSection() {
  const showDevCards = shouldRenderCard(false);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-20 flex min-h-svh w-full items-center px-4 py-24 text-white sm:px-8 sm:py-28"
    >
      {/* Mobile-only dark scrim so white typography reads cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-slate-950/75 lg:hidden"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left column: dark-mode typography + optional dev-only project/cert cards */}
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            05 / Projects
          </p>

          <h2
            id="projects-heading"
            className="mt-3 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[0.96] tracking-[-0.035em] text-white"
          >
            Built to perform,
            <br />
            day and night.
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
            From industrial enclosures to modular site workspaces, every
            Aadvica Enterprises structure is engineered for long-term
            reliability across changing site conditions.
          </p>

          {/* Unfilled client, project & certification cards: dev only, hidden in production */}
          {showDevCards && (
            <div className="mt-6 space-y-3">
              <div className="floating-card-dark rounded-2xl p-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-blue-300">
                  Projects [DEV PLACEHOLDER]
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {PROJECT_SLOTS.map((slot) => (
                    <div
                      key={slot.id}
                      className="rounded-xl border border-dashed border-white/20 bg-white/5 p-3"
                    >
                      <p className="font-display text-xs font-bold text-white">
                        [{slot.badge}]
                      </p>
                      <p className="mt-1 font-mono text-[10px] text-slate-400">
                        [{slot.sector}]
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="floating-card-dark rounded-2xl p-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-blue-300">
                  Certifications [DEV PLACEHOLDER]
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {CERT_SLOTS.map((cert) => (
                    <span
                      key={cert.id}
                      className="rounded-lg border border-dashed border-white/20 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                    >
                      [{cert.badge}]
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right stage: unobstructed showcase window for the night-lit 3D structure */}
        <div
          aria-hidden="true"
          className="hidden lg:col-span-7 lg:block lg:min-h-[480px]"
        />
      </div>
    </section>
  );
}
