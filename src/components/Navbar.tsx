"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  type SectionId,
  sceneState,
  subscribeActiveSection,
} from "@/lib/sceneState";

const NAV_ITEMS: { id: SectionId; href: string; label: string }[] = [
  { id: "overview", href: "#overview", label: "Overview" },
  { id: "interior", href: "#interior", label: "Interior" },
  { id: "construction", href: "#construction", label: "Construction" },
  { id: "delivery", href: "#delivery", label: "Delivery" },
  { id: "projects", href: "#projects", label: "Projects" },
];

const OBSERVED_SECTION_IDS: SectionId[] = [
  "overview",
  "interior",
  "construction",
  "delivery",
  "projects",
  "enquiry",
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<SectionId>(sceneState.activeSection);
  const isDark = active === "projects" || active === "enquiry";

  useEffect(() => {
    const unsubscribe = subscribeActiveSection((next) => setActive(next));

    const applyHashSection = () => {
      const hash = window.location.hash.replace("#", "") as SectionId;
      if (OBSERVED_SECTION_IDS.includes(hash)) {
        setActive(hash);
      }
    };
    applyHashSection();
    window.addEventListener("hashchange", applyHashSection);

    // Works under both normal and reduced-motion modes, including direct links to #enquiry
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as SectionId;
            if (OBSERVED_SECTION_IDS.includes(id)) {
              setActive(id);
            }
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    for (const id of OBSERVED_SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => {
      unsubscribe();
      window.removeEventListener("hashchange", applyHashSection);
      observer.disconnect();
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 sm:px-8 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-colors duration-500 sm:px-6 ${
          isDark
            ? "floating-card-dark text-white"
            : "floating-card text-ink"
        }`}
      >
        {/* Brand mark */}
        <a
          href="#overview"
          className="flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-xs font-bold text-white">
            A
          </span>
          <span className="font-display text-sm font-bold tracking-tight sm:text-base">
            Aadvica <span className="text-accent">Enterprises</span>
          </span>
        </a>

        {/* Centered 5-section links with active blue dot */}
        <div className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const isCurrent = active === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`inline-flex items-center gap-1.5 text-sm transition-colors ${
                  isCurrent
                    ? isDark
                      ? "font-semibold text-white"
                      : "font-semibold text-ink"
                    : isDark
                    ? "font-medium text-slate-300 hover:text-white"
                    : "font-medium text-ink-muted hover:text-ink"
                }`}
              >
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right pill CTA */}
        <div className="hidden md:block">
          <a
            href="#enquiry"
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              isDark
                ? "bg-white text-ink hover:bg-slate-200"
                : "bg-ink text-white hover:bg-accent"
            }`}
          >
            Request Quote
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors md:hidden ${
            isDark
              ? "border-white/20 bg-slate-900 text-white"
              : "border-line bg-white text-ink hover:border-accent hover:text-accent"
          }`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div
          id="mobile-nav"
          className={`mx-auto mt-2 max-w-7xl rounded-2xl p-4 md:hidden ${
            isDark ? "floating-card-dark text-white" : "floating-card text-ink"
          }`}
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-accent-soft hover:text-accent"
              >
                {active === item.id && (
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                )}
                {item.label}
              </a>
            ))}
            <a
              href="#enquiry"
              onClick={() => setOpen(false)}
              className={`mt-2 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                isDark
                  ? "bg-white text-ink hover:bg-slate-200"
                  : "bg-ink text-white hover:bg-accent"
              }`}
            >
              Request Quote
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
