import Link from "next/link";
import { IllustrativeArt, type ArtVariant } from "./IllustrativeArt";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroBannerProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  description: string;
  artVariant: ArtVariant;
}

export function PageHeroBanner({
  breadcrumbs,
  eyebrow,
  title,
  description,
  artVariant,
}: PageHeroBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#0f172a] pt-28 pb-16 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-7">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-300">
            <ol className="flex flex-wrap items-center gap-2">
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-amber-400"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            {description}
          </p>
        </div>
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-xl border border-white/10 shadow-2xl">
            <IllustrativeArt variant={artVariant} className="h-56 w-full sm:h-64" />
          </div>
        </div>
      </div>
    </section>
  );
}
