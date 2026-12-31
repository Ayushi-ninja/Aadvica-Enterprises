import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-white px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-base font-bold tracking-tight text-ink">
            Aadvica <span className="text-accent">Enterprises</span>
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Prefabricated structures & modular steel systems.{" "}
            <PlaceholderBadge label="PLACEHOLDER: LEGAL_ENTITY" />
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-5 text-xs font-medium text-ink-muted"
        >
          <a href="#solutions" className="hover:text-accent">
            Solutions
          </a>
          <a href="#process" className="hover:text-accent">
            Process
          </a>
          <a href="#specifications" className="hover:text-accent">
            Specs
          </a>
          <a href="#clients" className="hover:text-accent">
            Clients
          </a>
          <a href="#contact" className="hover:text-accent">
            Contact
          </a>
        </nav>

        <p className="text-xs text-ink-muted">
          © 2026 Aadvica Enterprises
        </p>
      </div>
    </footer>
  );
}
