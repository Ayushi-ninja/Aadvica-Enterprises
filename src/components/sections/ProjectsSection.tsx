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
      {/* Static dark backdrop active only under prefers-reduced-motion so text & night-lit fallback stay readable on desktop and mobile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden bg-[radial-gradient(ellipse_at_75%_40%,#172544_0%,#0b1222_52%,#050914_100%)] motion-reduce:block"
      />
      {/* Mobile-only dark scrim when animations are active */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-slate-950/75 lg:hidden motion-reduce:hidden"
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

        {/* Right stage: unobstructed showcase window for the night-lit 3D structure (or matching static night SVG under reduced motion) */}
        <div
          aria-hidden="true"
          className="hidden lg:col-span-7 lg:block lg:min-h-[480px] motion-reduce:flex motion-reduce:items-center motion-reduce:justify-center"
        >
          <svg
            viewBox="0 0 640 360"
            fill="none"
            className="hidden h-auto w-full max-w-xl drop-shadow-[0_24px_48px_rgba(0,0,0,0.55)] motion-reduce:block"
          >
            {/* Subtle ambient window spill glow */}
            <ellipse
              cx="360"
              cy="255"
              rx="185"
              ry="52"
              fill="#FFD79A"
              fillOpacity="0.14"
            />
            {/* Night plinth */}
            <polygon
              points="90,255 330,315 550,245 310,185"
              fill="#1E293B"
              stroke="#334155"
              strokeWidth="1.5"
            />
            <polygon points="90,255 330,315 330,330 90,270" fill="#0F172A" />
            <polygon points="330,315 550,245 550,260 330,330" fill="#172033" />
            {/* Left wall */}
            <polygon
              points="145,145 245,170 245,265 145,240"
              fill="#263248"
              stroke="#0F172A"
              strokeWidth="2"
            />
            {/* Blue accent modular door */}
            <polygon points="170,175 215,186 215,256 170,245" fill="#0057FF" />
            {/* Warm lit glazed bay */}
            <polygon
              points="245,170 485,112 485,205 245,265"
              fill="#FFD79A"
              fillOpacity="0.88"
              stroke="#0F172A"
              strokeWidth="2"
            />
            {/* Interior silhouette boxes */}
            <polygon
              points="285,188 365,168 365,222 285,242"
              fill="#FFF3DC"
              fillOpacity="0.65"
              stroke="#C29252"
              strokeWidth="1.2"
            />
            <polygon
              points="385,162 455,145 455,196 385,213"
              fill="#E2C799"
              fillOpacity="0.65"
              stroke="#8F6B35"
              strokeWidth="1.2"
            />
            {/* Dark roof deck */}
            <polygon points="120,130 360,72 515,108 260,168" fill="#0B1120" />
            {/* Top blue modular unit */}
            <polygon
              points="205,108 320,80 390,96 275,124"
              fill="#0057FF"
              fillOpacity="0.92"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
