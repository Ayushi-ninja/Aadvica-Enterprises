import Link from "next/link";
import { SERVICE_CATEGORIES } from "@/data/services";
import { IllustrativeArt, type ArtVariant } from "./IllustrativeArt";
import { RevealOnScroll } from "./RevealOnScroll";
import { FaqAccordion, type FaqItem } from "./FaqAccordion";
import { QuoteBanner } from "./QuoteBanner";

const CATEGORY_ART: Record<string, ArtVariant> = {
  prefabricated: "prefabricated",
  interior: "interior",
  fabrication: "fabrication",
  "civil-construction": "civil",
};

const WHY_CHOOSE_ITEMS = [
  {
    title: "Modular Design Flexibility",
    description:
      "Configurations can be adapted to site dimensions, functional layouts, and future expansion needs.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    title: "Coordinated Multi-Discipline Scope",
    description:
      "Prefabrication, interior finishing, metal/glass fabrication, and civil work under one planning umbrella.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2 2 7l10 5 10-5-10-5Z" />
        <path d="m2 17 10 5 10-5" />
        <path d="m2 12 10 5 10-5" />
      </svg>
    ),
  },
  {
    title: "Clear Scope & Documentation",
    description:
      "Every project starts with a written brief covering layout drawings, material choices, and site requirements.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="13" y2="17" />
      </svg>
    ),
  },
  {
    title: "Site-Ready Delivery Planning",
    description:
      "Transport, access checks, and assembly sequencing are planned before materials leave the workshop.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
];

const WORK_STEPS = [
  { step: "01", title: "Enquiry", text: "Share your location, intended use, and approximate footprint." },
  { step: "02", title: "Design", text: "Align on layout, structural scope, finishes, and site prep." },
  { step: "03", title: "Fabrication", text: "Components are cut, framed, and finished to the approved plan." },
  { step: "04", title: "Delivery", text: "Modules and materials are dispatched to your site." },
  { step: "05", title: "Handover", text: "Final assembly check and walkthrough before occupation." },
];

const USE_CASES: { title: string; text: string; art: ArtVariant }[] = [
  { title: "Homes", text: "Modular residences, cottages, and additional living units.", art: "homes" },
  { title: "Offices", text: "Site cabins, workspaces, and adaptable commercial studios.", art: "offices" },
  { title: "Cafes", text: "Compact hospitality kiosks, pop-up cafes, and dining bays.", art: "cafes" },
  { title: "Resorts", text: "Huts, capsule stays, and planned resort cluster developments.", art: "resorts" },
];

const GALLERY_ITEMS: { title: string; caption: string; art: ArtVariant }[] = [
  { title: "Modular Living Concept", caption: "[PLACEHOLDER: Project photo & location]", art: "gallery-1" },
  { title: "Interior Fit-Out Concept", caption: "[PLACEHOLDER: Project photo & location]", art: "gallery-2" },
  { title: "Fabrication & Facade Concept", caption: "[PLACEHOLDER: Project photo & location]", art: "gallery-3" },
];

const HOME_FAQS: FaqItem[] = [
  {
    question: "How do I start a project enquiry?",
    answer: "Use the Request Quote button to open the contact form and share your service category, site location, and requirements.",
  },
  {
    question: "Do you handle interiors and fabrication along with prefabricated structures?",
    answer: "Yes. Services span prefabricated structures, interior design and fit-outs, ACP/steel/aluminium/glass fabrication, and civil construction.",
  },
  {
    question: "How are timelines and pricing determined?",
    answer: "Timelines and pricing depend on structure size, specification, site access, and location. [PLACEHOLDER: Owner to add standard timeline/pricing guidance.]",
  },
  {
    question: "Can layouts be customized for a specific plot?",
    answer: "Yes. Layouts, openings, finishes, and interior divisions can be planned around your plot and intended use.",
  },
];

export function HomeRichSections() {
  return (
    <div className="relative z-30">
      {/* 1. Service categories (White) */}
      <section className="bg-white py-20 text-slate-900">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <RevealOnScroll>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600">
              Our Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Four core service divisions
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600">
              Explore prefabricated structures, interior works, fabrication, and civil construction from one coordinated team.
            </p>
          </RevealOnScroll>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_CATEGORIES.map((category, idx) => (
              <RevealOnScroll key={category.slug} delayMs={idx * 70}>
                <Link
                  href={`/services/${category.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <IllustrativeArt
                    variant={CATEGORY_ART[category.slug] ?? "prefabricated"}
                    className="h-44 w-full"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-semibold text-slate-900 group-hover:text-amber-700">
                      {category.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {category.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-amber-700">
                      Explore division
                      <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Why choose us (Light Grey) */}
      <section className="bg-slate-50 py-20 text-slate-900">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <RevealOnScroll>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600">
              Why Choose Us
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Practical planning, clear execution
            </h2>
          </RevealOnScroll>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <RevealOnScroll key={item.title} delayMs={idx * 70}>
                <div className="h-full rounded-xl border border-slate-200 bg-white p-6 transition-shadow duration-300 hover:shadow-md motion-reduce:transition-none">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                    {item.icon}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How we work (Dark Navy) */}
      <section className="bg-[#0f172a] py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <RevealOnScroll>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
              How We Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              From first enquiry to handover
            </h2>
          </RevealOnScroll>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {WORK_STEPS.map((item, idx) => (
              <RevealOnScroll key={item.step} delayMs={idx * 60}>
                <div className="h-full rounded-xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-amber-400/50 motion-reduce:transition-none">
                  <span className="font-mono text-xs font-semibold text-amber-400">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.text}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Where prefab is used (White) */}
      <section className="bg-white py-20 text-slate-900">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <RevealOnScroll>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600">
              Applications
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Where prefabricated structures are used
            </h2>
          </RevealOnScroll>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {USE_CASES.map((item, idx) => (
              <RevealOnScroll key={item.title} delayMs={idx * 70}>
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <IllustrativeArt variant={item.art} className="h-40 w-full" />
                  <div className="p-5">
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.text}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Project gallery preview (Light Grey) */}
      <section className="bg-slate-50 py-20 text-slate-900">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <RevealOnScroll className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600">
                Gallery Preview
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Concept & project showcase
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-sm font-semibold text-amber-700 hover:underline"
            >
              View all projects →
            </Link>
          </RevealOnScroll>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {GALLERY_ITEMS.map((item, idx) => (
              <RevealOnScroll key={item.title} delayMs={idx * 80}>
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <IllustrativeArt variant={item.art} className="h-52 w-full" />
                  <div className="p-5">
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">{item.caption}</p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordion (White) */}
      <section className="bg-white py-20 text-slate-900">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <RevealOnScroll>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600">
              FAQ
            </p>
            <h2 className="mt-2 mb-8 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Frequently asked questions
            </h2>
          </RevealOnScroll>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* 7. Quote Banner (Dark Navy) */}
      <QuoteBanner />
    </div>
  );
}
