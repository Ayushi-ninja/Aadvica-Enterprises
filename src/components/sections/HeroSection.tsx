"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownRight, ArrowRight, Box, Layers, Shield } from "lucide-react";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from("[data-hero-card]", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        delay: 0.25,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-svh w-full flex-col justify-between px-4 pb-8 pt-24 sm:px-6 sm:pb-12 sm:pt-30 lg:px-10"
    >
      {/* Mobile-only soft white top scrim scoped to Hero so headline & copy stay crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[66%] bg-gradient-to-b from-white via-white/95 to-transparent lg:hidden"
      />

      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left column: real semantic SEO text with huge bold heading */}
        <div className="relative z-10 lg:col-span-5">
          <div
            data-hero-reveal
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Prefabricated Structures
          </div>

          <h1
            data-hero-reveal
            className="font-display text-[clamp(2.75rem,7.5vw,5.15rem)] font-bold leading-[0.94] tracking-[-0.04em] text-ink"
          >
            Modular
            <br />
            steel spaces,
            <br />
            <span className="text-accent">built faster.</span>
          </h1>

          <p
            data-hero-reveal
            className="mt-5 max-w-md rounded-2xl bg-white/75 text-base leading-relaxed text-ink-muted backdrop-blur-[2px] sm:text-lg lg:bg-transparent lg:backdrop-blur-none"
          >
            Aadvica Enterprises engineers factory-fabricated structural steel
            buildings, modular enclosures, and rapid-assembly workspaces built
            for predictable timelines and scalable expansion.
          </p>

          <div
            data-hero-reveal
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#solutions"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Explore Structures
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right column: unobstructed stage for the persistent low-poly 3D building + bottom-right floating cards */}
        <div className="relative flex min-h-[250px] flex-col justify-end gap-3 sm:min-h-[320px] lg:col-span-7 lg:min-h-[540px]">
          <div className="mt-auto grid grid-cols-1 gap-3 sm:grid-cols-2 lg:ml-auto lg:w-full lg:max-w-lg">
            <article
              data-hero-card
              className="floating-card rounded-2xl p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Box className="h-4 w-4" aria-hidden="true" />
                </div>
                <PlaceholderBadge label="PLACEHOLDER" />
              </div>
              <p className="mt-2.5 font-display text-lg font-bold tracking-tight text-ink">
                Lead Time
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                Fabrication-to-erection schedule.
              </p>
            </article>

            <article
              data-hero-card
              className="floating-card rounded-2xl p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </div>
                <PlaceholderBadge label="PLACEHOLDER" />
              </div>
              <p className="mt-2.5 font-display text-lg font-bold tracking-tight text-ink">
                Clear-Span Range
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                Engineered bay width capacity.
              </p>
            </article>
          </div>
        </div>
      </div>

      {/* Bottom floating strip */}
      <div
        data-hero-reveal
        className="mx-auto mt-6 flex w-full max-w-7xl flex-col items-start justify-between gap-3 border-t border-line pt-4 text-xs text-ink-muted sm:flex-row sm:items-center"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-medium text-ink">
            <Shield className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            Quality standard:
          </span>
          <PlaceholderBadge label="PLACEHOLDER: CERTIFICATION" />
        </div>
        <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
          Scroll to inspect modular assembly ↓
        </span>
      </div>
    </section>
  );
}
