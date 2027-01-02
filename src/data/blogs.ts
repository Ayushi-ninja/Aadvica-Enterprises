export interface BlogPost {
  slug: string;
  title: string;
  topic: string;
  excerpt: string;
  isPlaceholder: boolean;
  sections: {
    heading: string;
    body: string;
  }[];
}

/**
 * Sample placeholder blog posts for layout preview.
 * Visible in the /blogs listing only when NEXT_PUBLIC_SHOW_PLACEHOLDERS=true.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "planning-a-prefabricated-structure",
    title: "Planning a Prefabricated Structure on Your Plot",
    topic: "PREFABRICATED",
    excerpt:
      "A sample checklist covering site access, foundation readiness, and modular layout choices before fabrication begins.",
    isPlaceholder: true,
    sections: [
      {
        heading: "1. Confirm Site Access & Footprint",
        body: "Before finalizing module sizes, check road width, turning clearance, and level ground needed for unloading and placement.",
      },
      {
        heading: "2. Align Foundation & Utilities",
        body: "Confirm slab dimensions, anchor positions, water routing, and electrical entry points early so on-site assembly stays straightforward.",
      },
      {
        heading: "3. Finalize Envelope & Finish Details",
        body: "Select wall insulation, glazing bays, door placement, and exterior finishes prior to shop fabrication to avoid mid-project rework.",
      },
    ],
  },
  {
    slug: "choosing-interior-materials-for-modular-spaces",
    title: "Choosing Interior Materials for Modular Spaces",
    topic: "INTERIORS",
    excerpt:
      "Sample notes on pairing ceilings, flooring, panelling, and uPVC openings for durable everyday use.",
    isPlaceholder: true,
    sections: [
      {
        heading: "Prioritize Low-Maintenance Surfaces",
        body: "Selecting moisture-resistant boards, practical laminates, and cleanable wall finishes helps keep upkeep simple across homes and commercial spaces.",
      },
      {
        heading: "Coordinate Openings & Lighting Early",
        body: "Plan false ceiling recesses, blinds, and uPVC or aluminium frames together so joints and clearances look clean on handover.",
      },
      {
        heading: "Match Colors to Natural Light",
        body: "Light wall tones and balanced daylight openings help compact footprints feel open and calm.",
      },
    ],
  },
  {
    slug: "steel-acp-and-glass-fabrication-basics",
    title: "Steel, ACP & Glass Fabrication Basics",
    topic: "FABRICATION",
    excerpt:
      "Sample overview of how structural mild steel, stainless railings, ACP facades, and toughened glass work together.",
    isPlaceholder: true,
    sections: [
      {
        heading: "Primary Frame vs. Architectural Finish",
        body: "Mild steel handles core framing and spans, while ACP, aluminium, stainless steel, and glass shape the exterior facade and interior partitions.",
      },
      {
        heading: "Shop Prep Improves Site Fit",
        body: "Accurate measurements and workshop fabrication reduce cutting, grinding, and alignment delays on site.",
      },
      {
        heading: "Coating & Weather Sealing",
        body: "Proper priming, clean fasteners, and exterior-grade sealants protect fabricated assemblies from moisture and wear.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
