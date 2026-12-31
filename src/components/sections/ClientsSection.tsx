import { Award, Building, CheckCircle2 } from "lucide-react";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

const CLIENT_SLOTS = [
  { id: 1, label: "CLIENT_LOGO_01", sector: "SECTOR_01" },
  { id: 2, label: "CLIENT_LOGO_02", sector: "SECTOR_02" },
  { id: 3, label: "CLIENT_LOGO_03", sector: "SECTOR_03" },
  { id: 4, label: "CLIENT_LOGO_04", sector: "SECTOR_04" },
];

const CERT_SLOTS = [
  {
    id: 1,
    title: "Quality Management System",
    placeholder: "PLACEHOLDER: CERT_01",
  },
  {
    id: 2,
    title: "Structural Welding & Fabrication",
    placeholder: "PLACEHOLDER: CERT_02",
  },
  {
    id: 3,
    title: "Safety & Site Compliance",
    placeholder: "PLACEHOLDER: CERT_03",
  },
];

export function ClientsSection() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="relative flex w-full items-center bg-white/90 px-4 pb-16 pt-24 backdrop-blur-[2px] sm:px-6 sm:pb-24 sm:pt-28 lg:px-10"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Clients & Certifications
            </div>
            <h2
              id="clients-heading"
              className="font-display text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[0.96] tracking-[-0.035em] text-ink"
            >
              Proof slots,
              <br />
              <span className="text-accent">zero fluff.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              Replace these blueprint slots with verified client names, project
              sectors, and accredited certifications issued to Aadvica
              Enterprises.
            </p>
          </div>
        </div>

        {/* Client placeholder slots */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLIENT_SLOTS.map((slot) => (
            <div
              key={slot.id}
              className="floating-card flex flex-col items-start justify-between gap-4 rounded-2xl border-dashed border-accent/25 p-5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Building className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <PlaceholderBadge label={slot.label} />
                <p className="text-xs text-ink-muted">
                  Sector: <PlaceholderBadge label={slot.sector} />
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications placeholder strip */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {CERT_SLOTS.map((cert) => (
            <article
              key={cert.id}
              className="floating-card rounded-2xl p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </div>
                <CheckCircle2 className="h-4 w-4 text-accent/50" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-base font-bold tracking-tight text-ink">
                {cert.title}
              </h3>
              <div className="mt-2">
                <PlaceholderBadge label={cert.placeholder} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
