import Link from "next/link";
import { SERVICE_CATEGORIES } from "@/data/services";

export function SiteFooter() {
  return (
    <footer className="relative z-20 border-t border-line bg-white px-4 py-12 text-ink sm:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-display text-base font-bold tracking-tight"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-xs font-bold text-white">
              A
            </span>
            <span>
              Aadvica <span className="text-accent">Enterprises</span>
            </span>
          </Link>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-ink-muted">
            Prefabricated structures, interiors, metal &amp; glass fabrication,
            and civil construction.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-flex items-center rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent"
          >
            Request Quote
          </Link>
        </div>

        <div className="md:col-span-3">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
            Services
          </p>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li>
              <Link
                href="/services"
                className="text-ink-muted transition-colors hover:text-accent"
              >
                All Services
              </Link>
            </li>
            {SERVICE_CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/services/${cat.slug}`}
                  className="text-ink-muted transition-colors hover:text-accent"
                >
                  {cat.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
            Company
          </p>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li>
              <Link
                href="/"
                className="text-ink-muted transition-colors hover:text-accent"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="text-ink-muted transition-colors hover:text-accent"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/projects"
                className="text-ink-muted transition-colors hover:text-accent"
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                href="/blogs"
                className="text-ink-muted transition-colors hover:text-accent"
              >
                Blogs
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-ink-muted transition-colors hover:text-accent"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
            Legal
          </p>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li>
              <Link
                href="/privacy-policy"
                className="text-ink-muted transition-colors hover:text-accent"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="text-ink-muted transition-colors hover:text-accent"
              >
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
        <p>© 2027 Aadvica Enterprises</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/privacy-policy" className="hover:text-accent">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-accent">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
