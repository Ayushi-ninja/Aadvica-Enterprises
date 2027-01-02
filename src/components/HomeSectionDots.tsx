"use client";

import { useEffect, useState } from "react";
import {
  type SectionId,
  sceneState,
  subscribeActiveSection,
} from "@/lib/sceneState";

const HOME_SECTIONS: { id: SectionId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "interior", label: "Interior" },
  { id: "construction", label: "Construction" },
  { id: "delivery", label: "Delivery" },
  { id: "projects", label: "Projects" },
];

/**
 * Floating section dots rendered ONLY on the Home (/) scroll-driven story.
 */
export function HomeSectionDots() {
  const [active, setActive] = useState<SectionId>(sceneState.activeSection);
  const [visible, setVisible] = useState(true);
  const isDark = active === "projects" || active === "enquiry";

  useEffect(() => {
    const unsubscribe = subscribeActiveSection((next) => setActive(next));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as SectionId;
            if (HOME_SECTIONS.some((s) => s.id === id) || id === "enquiry") {
              setActive(id);
            }
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    for (const s of [...HOME_SECTIONS, { id: "enquiry" as SectionId }]) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }

    const handleScroll = () => {
      const projectsEl = document.getElementById("projects");
      if (!projectsEl) return;
      const rect = projectsEl.getBoundingClientRect();
      setVisible(rect.bottom > window.innerHeight * 0.25);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      unsubscribe();
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  if (!visible) return null;

  return (
    <nav
      aria-label="Home sections"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 transition-opacity duration-200 motion-reduce:transition-none lg:flex"
    >
      {HOME_SECTIONS.map((section) => {
        const isCurrent = active === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-label={`Jump to ${section.label}`}
            aria-current={isCurrent ? "true" : undefined}
            className={`group flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
              isCurrent
                ? isDark
                  ? "floating-card-dark text-white"
                  : "floating-card text-ink"
                : isDark
                ? "text-slate-400 hover:text-white"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <span
              className={`transition-opacity ${
                isCurrent ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              }`}
            >
              {section.label}
            </span>
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full transition-transform ${
                isCurrent
                  ? "scale-110 bg-accent ring-4 ring-accent/20"
                  : isDark
                  ? "bg-slate-500 group-hover:bg-white"
                  : "bg-slate-300 group-hover:bg-ink"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
