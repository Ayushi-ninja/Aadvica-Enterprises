"use client";

import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import {
  type SectionId,
  sceneState,
  subscribeActiveSection,
} from "@/lib/sceneState";

const OBSERVED_HOME_IDS: SectionId[] = [
  "overview",
  "interior",
  "construction",
  "delivery",
  "projects",
  "enquiry",
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileExpandedCat, setMobileExpandedCat] = useState<string | null>(
    null
  );
  const [activeSection, setActiveSection] = useState<SectionId>(
    sceneState.activeSection
  );

  const dropdownContainerRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);

  const isDark =
    isHome && (activeSection === "projects" || activeSection === "enquiry");

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
    setMobileExpandedCat(null);
  }, [pathname]);

  // Track Home section state only when on "/"
  useEffect(() => {
    if (!isHome) {
      setActiveSection("overview");
      return;
    }

    const unsubscribe = subscribeActiveSection((next) =>
      setActiveSection(next)
    );

    const applyHashSection = () => {
      const hash = window.location.hash.replace("#", "") as SectionId;
      if (OBSERVED_HOME_IDS.includes(hash)) {
        setActiveSection(hash);
      }
    };
    applyHashSection();
    window.addEventListener("hashchange", applyHashSection);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as SectionId;
            if (OBSERVED_HOME_IDS.includes(id)) {
              setActiveSection(id);
            }
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    for (const id of OBSERVED_HOME_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => {
      unsubscribe();
      window.removeEventListener("hashchange", applyHashSection);
      observer.disconnect();
    };
  }, [isHome]);

  // Close desktop dropdown on outside click
  useEffect(() => {
    if (!servicesOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [servicesOpen]);

  const handleTriggerKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setServicesOpen(true);
        requestAnimationFrame(() => firstMenuLinkRef.current?.focus());
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setServicesOpen((prev) => !prev);
      }
    } else if (e.key === "Escape") {
      setServicesOpen(false);
    }
  };

  const handleDropdownKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setServicesOpen(false);
      servicesButtonRef.current?.focus();
    }
  };

  const handleDropdownBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setServicesOpen(false);
    }
  };

  const linkClass = (href: string) => {
    const active =
      href === "/" ? pathname === "/" : pathname.startsWith(href);
    if (active) {
      return isDark
        ? "font-semibold text-white"
        : "font-semibold text-accent";
    }
    return isDark
      ? "font-medium text-slate-300 hover:text-white"
      : "font-medium text-ink-muted hover:text-ink";
  };

  const servicesActive = pathname.startsWith("/services");

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 sm:px-8 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={`relative mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-colors duration-300 sm:px-6 ${
          isDark
            ? "floating-card-dark text-white"
            : "floating-card text-ink"
        }`}
      >
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent text-xs font-bold text-white">
            A
          </span>
          <span className="whitespace-nowrap font-display text-sm font-bold tracking-tight sm:text-base">
            Aadvica <span className={isDark ? "text-amber-400" : "text-accent"}>Enterprises</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-5 lg:flex">
          <Link href="/" className={`text-sm transition-colors ${linkClass("/")}`}>
            Home
          </Link>

          {/* Services dropdown */}
          <div
            ref={dropdownContainerRef}
            className="relative"
            onKeyDown={handleDropdownKeyDown}
            onBlur={handleDropdownBlur}
          >
            <button
              ref={servicesButtonRef}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-desktop-menu"
              aria-haspopup="true"
              onClick={() => setServicesOpen((prev) => !prev)}
              onKeyDown={handleTriggerKeyDown}
              className={`inline-flex items-center gap-1 rounded-lg py-1 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                servicesActive
                  ? isDark
                    ? "font-semibold text-white"
                    : "font-semibold text-accent"
                  : isDark
                  ? "font-medium text-slate-300 hover:text-white"
                  : "font-medium text-ink-muted hover:text-ink"
              }`}
            >
              Services
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition-transform ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div
                id="services-desktop-menu"
                role="region"
                aria-label="Services menu"
                className={`absolute left-1/2 top-full mt-3 w-[min(860px,calc(100vw-4rem))] -translate-x-1/2 rounded-3xl p-6 shadow-2xl ${
                  isDark
                    ? "floating-card-dark text-white"
                    : "floating-card bg-white/95 text-ink"
                }`}
              >
                <div className="mb-4 flex items-center justify-between border-b border-current/10 pb-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                    All Service Categories
                  </span>
                  <Link
                    ref={firstMenuLinkRef}
                    href="/services"
                    onClick={() => setServicesOpen(false)}
                    className="inline-flex items-center gap-1 rounded-lg text-xs font-semibold text-accent hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    View all services
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-4 gap-5">
                  {SERVICE_CATEGORIES.map((category) => (
                    <div key={category.slug} className="min-w-0">
                      <Link
                        href={`/services/${category.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className={`block rounded-md font-display text-sm font-bold tracking-tight transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          isDark
                            ? "text-white hover:text-blue-300"
                            : "text-ink hover:text-accent"
                        }`}
                      >
                        {category.shortName}
                      </Link>

                      {category.items.length > 0 ? (
                        <ul className="mt-2.5 space-y-1.5">
                          {category.items.map((item) => (
                            <li key={item.slug}>
                              <Link
                                href={`/services/${item.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className={`block rounded-md py-0.5 text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                                  isDark
                                    ? "text-slate-300 hover:text-white"
                                    : "text-ink-muted hover:text-accent"
                                }`}
                              >
                                {item.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p
                          className={`mt-2.5 text-xs leading-relaxed ${
                            isDark ? "text-slate-400" : "text-ink-muted"
                          }`}
                        >
                          Foundations, slabs, masonry, and site civil works.
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/about"
            className={`text-sm transition-colors ${linkClass("/about")}`}
          >
            About Us
          </Link>
          <Link
            href="/projects"
            className={`text-sm transition-colors ${linkClass("/projects")}`}
          >
            Projects
          </Link>
          <Link
            href="/blogs"
            className={`text-sm transition-colors ${linkClass("/blogs")}`}
          >
            Blogs
          </Link>
          <Link
            href="/contact"
            className={`text-sm transition-colors ${linkClass("/contact")}`}
          >
            Contact Us
          </Link>
        </div>

        {/* Request Quote pill */}
        <div className="hidden lg:block">
          <Link
            href="/contact"
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              isDark
                ? "bg-white text-ink hover:bg-slate-200"
                : "bg-ink text-white hover:bg-accent"
            }`}
          >
            Request Quote
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors lg:hidden ${
            isDark
              ? "border-white/20 bg-slate-900 text-white"
              : "border-line bg-white text-ink hover:border-accent hover:text-accent"
          }`}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile drawer with Services accordion */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className={`mx-auto mt-2 max-h-[calc(100svh-5.5rem)] max-w-7xl overflow-y-auto rounded-2xl p-4 lg:hidden ${
            isDark ? "floating-card-dark text-white" : "floating-card text-ink"
          }`}
        >
          <div className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-accent-soft hover:text-accent"
            >
              Home
            </Link>

            {/* Mobile Services accordion */}
            <div className="rounded-xl border border-current/10">
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services-accordion"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium hover:bg-accent-soft hover:text-accent"
              >
                <span>Services</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 transition-transform ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div
                  id="mobile-services-accordion"
                  className="space-y-1 border-t border-current/10 px-2 py-2"
                >
                  <Link
                    href="/services"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-2.5 py-2 text-xs font-semibold text-accent hover:bg-accent-soft"
                  >
                    View all services →
                  </Link>

                  {SERVICE_CATEGORIES.map((category) => {
                    const hasItems = category.items.length > 0;
                    const expanded = mobileExpandedCat === category.slug;

                    if (!hasItems) {
                      return (
                        <Link
                          key={category.slug}
                          href={`/services/${category.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-lg px-2.5 py-2 text-xs font-semibold hover:bg-accent-soft hover:text-accent"
                        >
                          {category.shortName}
                        </Link>
                      );
                    }

                    return (
                      <div key={category.slug}>
                        <button
                          type="button"
                          aria-expanded={expanded}
                          aria-controls={`mobile-cat-${category.slug}`}
                          onClick={() =>
                            setMobileExpandedCat((prev) =>
                              prev === category.slug ? null : category.slug
                            )
                          }
                          className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-semibold hover:bg-accent-soft hover:text-accent"
                        >
                          <span>{category.shortName}</span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-3.5 w-3.5 transition-transform ${
                              expanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {expanded && (
                          <ul
                            id={`mobile-cat-${category.slug}`}
                            className="ml-3 space-y-0.5 border-l border-current/15 py-1 pl-2.5"
                          >
                            <li>
                              <Link
                                href={`/services/${category.slug}`}
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-md py-1.5 text-xs font-medium text-accent hover:underline"
                              >
                                All {category.shortName}
                              </Link>
                            </li>
                            {category.items.map((item) => (
                              <li key={item.slug}>
                                <Link
                                  href={`/services/${item.slug}`}
                                  onClick={() => setMobileOpen(false)}
                                  className="block rounded-md py-1.5 text-xs opacity-85 hover:text-accent hover:opacity-100"
                                >
                                  {item.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-accent-soft hover:text-accent"
            >
              About Us
            </Link>
            <Link
              href="/projects"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-accent-soft hover:text-accent"
            >
              Projects
            </Link>
            <Link
              href="/blogs"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-accent-soft hover:text-accent"
            >
              Blogs
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-accent-soft hover:text-accent"
            >
              Contact Us
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className={`mt-2 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                isDark
                  ? "bg-white text-ink hover:bg-slate-200"
                  : "bg-ink text-white hover:bg-accent"
              }`}
            >
              Request Quote
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
