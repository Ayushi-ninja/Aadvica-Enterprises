export interface ServiceItem {
  slug: string;
  name: string;
  summary: string;
  highlights: string[];
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ServiceCategory {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  items: ServiceItem[];
}

export interface ResolvedServiceContent {
  slug: string;
  title: string;
  eyebrow: string;
  tagline: string;
  overview: string;
  backHref: string;
  backLabel: string;
  features: ServiceFeature[];
  process: ServiceProcessStep[];
  faqs: ServiceFaq[];
  subItems?: { name: string; href: string; summary: string }[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "prefabricated",
    name: "Prefabricated Structures",
    shortName: "Prefabricated",
    description:
      "Factory-fabricated modular buildings and enclosures engineered for predictable timelines and rapid on-site assembly.",
    items: [
      {
        slug: "houses",
        name: "Houses",
        summary:
          "Modular prefabricated homes designed with structural steel framing and insulated wall panels.",
        highlights: [
          "Factory-controlled frame fabrication",
          "Configurable room layouts",
          "Insulated envelope for thermal comfort",
        ],
      },
      {
        slug: "huts-and-cottages",
        name: "Huts & Cottages",
        summary:
          "Compact prefab huts and cottages suited for hospitality retreats, farmhouses, and scenic plots.",
        highlights: [
          "Minimal on-site disruption",
          "Weather-ready exterior cladding",
          "Customizable deck and glazing bays",
        ],
      },
      {
        slug: "capsule-houses",
        name: "Capsule Houses",
        summary:
          "Sleek, self-contained modular capsule units built for fast deployment and compact footprints.",
        highlights: [
          "Transport-ready modular dimensions",
          "Clean glazed front elevations",
          "Integrated services routing",
        ],
      },
      {
        slug: "portable-cabins",
        name: "Portable Cabins",
        summary:
          "Relocatable site offices, guard rooms, and utility cabins built for durability and quick setup.",
        highlights: [
          "Crane-liftable structural frame",
          "Ready for electrical and HVAC fit-outs",
          "Easy to relocate across sites",
        ],
      },
      {
        slug: "cafes",
        name: "Cafes",
        summary:
          "Architectural prefab cafe kiosks and modular dining spaces crafted for quick commercial launches.",
        highlights: [
          "Wide serving windows and glass bays",
          "Brand-ready exterior facade finishes",
          "Expandable seating deck modules",
        ],
      },
      {
        slug: "resort-development",
        name: "Resort Development",
        summary:
          "End-to-end modular cottages, reception pavilions, and amenity structures for hospitality projects.",
        highlights: [
          "Phased multi-unit deployment",
          "Consistent architectural language",
          "Coordinated utility planning",
        ],
      },
    ],
  },
  {
    slug: "interior",
    name: "Interior Solutions",
    shortName: "Interior",
    description:
      "Complete interior fit-outs tailored to both prefabricated structures and conventional residential or commercial spaces.",
    items: [
      {
        slug: "interior-design",
        name: "Interior Design",
        summary:
          "Space planning, material palettes, and turnkey interior coordination for homes, offices, and hospitality.",
        highlights: [
          "Functional zone planning",
          "Lighting and finish coordination",
          "Single-point execution oversight",
        ],
      },
      {
        slug: "modular-kitchen",
        name: "Modular Kitchen",
        summary:
          "Precision-fit modular kitchen cabinetry engineered for ergonomic workflow and durable finishes.",
        highlights: [
          "Custom layout configurations",
          "Moisture-resistant core options",
          "Soft-close hardware integration",
        ],
      },
      {
        slug: "false-ceiling-and-panelling",
        name: "False Ceiling & Panelling",
        summary:
          "Clean gypsum, grid, and decorative wall panelling systems with integrated lighting recesses.",
        highlights: [
          "Concealed wiring and ducts",
          "Acoustic and visual refinement",
          "Crisp shadow-gap detailing",
        ],
      },
      {
        slug: "upvc",
        name: "uPVC",
        summary:
          "Low-maintenance uPVC doors and windows engineered for acoustic insulation and weather sealing.",
        highlights: [
          "Multi-chamber insulating profiles",
          "Sliding and casement options",
          "Corrosion-resistant frames",
        ],
      },
      {
        slug: "furniture",
        name: "Furniture",
        summary:
          "Custom-built workstations, storage units, and loose furniture matched to interior proportions.",
        highlights: [
          "Made-to-measure cabinetry",
          "Commercial and residential grades",
          "Coordinated laminate and veneer finishes",
        ],
      },
      {
        slug: "paint-and-polish",
        name: "Paint & Polish",
        summary:
          "Interior and exterior coating, texture finishes, and wood polishing executed with proper surface prep.",
        highlights: [
          "Clean priming and putty preparation",
          "Matte, satin, and textured finishes",
          "Durable exterior weather coats",
        ],
      },
      {
        slug: "flooring",
        name: "Flooring",
        summary:
          "Tile, vinyl, SPC, and wooden flooring installations leveled for durability and crisp joints.",
        highlights: [
          "Subfloor leveling and preparation",
          "High-traffic commercial options",
          "Seamless skirting coordination",
        ],
      },
      {
        slug: "wallpaper",
        name: "Wallpaper",
        summary:
          "Curated decorative and textured wallcoverings installed with tight seam alignment.",
        highlights: [
          "Feature wall and full-room wraps",
          "Washable vinyl and textured options",
          "Bubble-free installation",
        ],
      },
      {
        slug: "pvc-panels",
        name: "PVC Panels",
        summary:
          "Quick-install PVC wall and ceiling panels ideal for damp-prone or rapid-renovation interiors.",
        highlights: [
          "Water-resistant surface finish",
          "Fast interlocking installation",
          "Low ongoing maintenance",
        ],
      },
      {
        slug: "blinds",
        name: "Blinds",
        summary:
          "Roller, zebra, venetian, and blackout blinds fitted cleanly to uPVC and aluminium glazing.",
        highlights: [
          "Light and glare control",
          "Custom window sizing",
          "Manual and motorized options",
        ],
      },
    ],
  },
  {
    slug: "fabrication",
    name: "Metal & Glass Fabrication",
    shortName: "Fabrication",
    description:
      "Precision structural and architectural fabrication across ACP, steel, aluminium, and glass systems.",
    items: [
      {
        slug: "acp",
        name: "ACP",
        summary:
          "Aluminium Composite Panel facades, signage, and exterior cladding with crisp folded joints.",
        highlights: [
          "Clean facade weather protection",
          "Precision CNC grooving and bending",
          "Subframe alignment and sealing",
        ],
      },
      {
        slug: "stainless-steel",
        name: "Stainless Steel",
        summary:
          "Corrosion-resistant railings, balustrades, gates, and custom stainless fabrication.",
        highlights: [
          "Brushed and mirror finish options",
          "Clean TIG weld finishing",
          "Indoor and outdoor durability",
        ],
      },
      {
        slug: "mild-steel",
        name: "Mild Steel",
        summary:
          "Structural steel frames, trusses, staircases, canopies, and heavy-duty fabrication works.",
        highlights: [
          "Shop-fabricated portal frames",
          "Primer and industrial coat protection",
          "Bolted or welded site erection",
        ],
      },
      {
        slug: "aluminium",
        name: "Aluminium",
        summary:
          "Architectural aluminium partitions, doors, windows, and glazing subframes.",
        highlights: [
          "Slimline modern profiles",
          "Powder-coated finish options",
          "Accurate site measurements",
        ],
      },
      {
        slug: "glass",
        name: "Glass",
        summary:
          "Toughened glass partitions, railings, shower enclosures, and structural glazing facades.",
        highlights: [
          "Clear, frosted, and tinted options",
          "Stainless patch fittings and hardware",
          "Safe edge-polished installation",
        ],
      },
    ],
  },
  {
    slug: "civil-construction",
    name: "Civil Construction",
    shortName: "Civil Construction",
    description:
      "Foundations, site development, concrete slabs, masonry, and structural civil works supporting modular and turnkey builds.",
    items: [],
  },
];

export function getServiceCategory(slug: string): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getServiceItem(
  categorySlug: string,
  itemSlug: string
): { category: ServiceCategory; item: ServiceItem } | undefined {
  const category = getServiceCategory(categorySlug);
  if (!category) return undefined;
  const item = category.items.find((i) => i.slug === itemSlug);
  if (!item) return undefined;
  return { category, item };
}

const DEFAULT_PROCESS: Record<string, ServiceProcessStep[]> = {
  prefabricated: [
    {
      step: "01",
      title: "Site & Brief Review",
      description:
        "We review your plot access, intended use, room layout, and utility connections.",
    },
    {
      step: "02",
      title: "Structural Planning",
      description:
        "Steel frame geometry, insulated wall panels, glazing bays, and finishes are finalized before fabrication.",
    },
    {
      step: "03",
      title: "Shop Fabrication",
      description:
        "Primary frames and modular components are cut, welded, finished, and checked indoors.",
    },
    {
      step: "04",
      title: "Delivery & Assembly",
      description:
        "Components are transported to site, bolted onto prepared supports, sealed, and handed over.",
    },
  ],
  interior: [
    {
      step: "01",
      title: "Measurement & Consultation",
      description:
        "On-site measurements, usage needs, lighting preferences, and storage goals are documented.",
    },
    {
      step: "02",
      title: "Layout & Material Selection",
      description:
        "Room zones, finishes, hardware, and surface colors are aligned into a single practical scope.",
    },
    {
      step: "03",
      title: "Fabrication & Site Prep",
      description:
        "Modular units are prepared in parallel while walls, ceilings, and services are readied on site.",
    },
    {
      step: "04",
      title: "Installation & Finishing",
      description:
        "Fitting, edge sealing, final paint or polish touch-ups, and a walkthrough before handover.",
    },
  ],
  fabrication: [
    {
      step: "01",
      title: "Site Survey & Drawings",
      description:
        "Exact opening dimensions, anchoring surfaces, and structural load paths are captured.",
    },
    {
      step: "02",
      title: "Material & Finish Spec",
      description:
        "Section profiles, panel or glass thickness, coatings, and hardware are confirmed.",
    },
    {
      step: "03",
      title: "Precision Shop Work",
      description:
        "Cutting, bending, welding, and surface finishing happen under controlled workshop conditions.",
    },
    {
      step: "04",
      title: "Erection & Alignment",
      description:
        "Secure anchoring, plumb alignment, weather sealing, and clean site handover.",
    },
  ],
  "civil-construction": [
    {
      step: "01",
      title: "Ground Assessment",
      description:
        "Plot levels, drainage paths, and foundation requirements are reviewed for the planned build.",
    },
    {
      step: "02",
      title: "Layout & Excavation",
      description:
        "Accurate marking, footing excavation, and base preparation aligned to structural drawings.",
    },
    {
      step: "03",
      title: "Structural Concrete & Masonry",
      description:
        "RCC foundations, plinth beams, slabs, and masonry executed with proper curing.",
    },
    {
      step: "04",
      title: "Surface Check & Handover",
      description:
        "Level verification, anchor alignment checks, and a clean pad ready for superstructure work.",
    },
  ],
};

function buildFaqs(subject: string, isPrefab: boolean): ServiceFaq[] {
  return [
    {
      question: `Can ${subject.toLowerCase()} be customized to my site dimensions?`,
      answer: `Yes. Every ${subject.toLowerCase()} requirement is scoped around your plot size, access constraints, and functional layout before work begins.`,
    },
    {
      question: isPrefab
        ? `What site preparation is needed before delivery?`
        : `Do you handle both supply and installation?`,
      answer: isPrefab
        ? `Most prefabricated units require a level foundation pad or engineered support points with clear approach access for transport and lifting.`
        : `Yes. Material coordination, fabrication or preparation, and on-site installation are managed under a single scope.`,
    },
    {
      question: `How do I get a quote for ${subject.toLowerCase()}?`,
      answer: `Use the enquiry form on our Contact page with your site location, approximate dimensions, and intended use so we can respond with a tailored estimate.`,
    },
  ];
}

export function getAllServiceSlugs(): string[] {
  const categorySlugs = SERVICE_CATEGORIES.map((c) => c.slug);
  const itemSlugs = SERVICE_CATEGORIES.flatMap((c) =>
    c.items.map((i) => i.slug)
  );
  return Array.from(new Set([...categorySlugs, ...itemSlugs]));
}

export function getServiceBySlug(slug: string): ResolvedServiceContent | undefined {
  // Match top-level category slug
  const category = getServiceCategory(slug);
  if (category) {
    const process =
      DEFAULT_PROCESS[category.slug] ?? DEFAULT_PROCESS.prefabricated;
    return {
      slug: category.slug,
      title: category.name,
      eyebrow: `Service Category`,
      tagline: category.description,
      overview: `Aadvica Enterprises plans and executes ${category.name.toLowerCase()} with clear technical detailing, practical material choices, and predictable site coordination. Whether delivered as a standalone requirement or paired with our other disciplines, every scope starts from verified site measurements.`,
      backHref: "/services",
      backLabel: "All Services",
      features:
        category.items.length > 0
          ? category.items.slice(0, 4).map((item) => ({
              title: item.name,
              description: item.summary,
            }))
          : [
              {
                title: "Foundations & Pads",
                description:
                  "Level RCC footings and concrete slabs prepared to receive prefabricated steel frames.",
              },
              {
                title: "Plinth & Masonry",
                description:
                  "Clean masonry walls, retaining edges, and perimeter drainage detailing.",
              },
              {
                title: "Anchor Readiness",
                description:
                  "Accurate base-plate and bolt alignment so superstructure erection proceeds smoothly.",
              },
              {
                title: "Single-Team Coordination",
                description:
                  "Direct handoff between civil base work, fabrication, and interior finishing.",
              },
            ],
      process,
      faqs: buildFaqs(category.name, category.slug === "prefabricated"),
      subItems:
        category.items.length > 0
          ? category.items.map((item) => ({
              name: item.name,
              href: `/services/${item.slug}`,
              summary: item.summary,
            }))
          : undefined,
    };
  }

  // Match individual service item slug
  for (const cat of SERVICE_CATEGORIES) {
    const item = cat.items.find((i) => i.slug === slug);
    if (item) {
      const process = DEFAULT_PROCESS[cat.slug] ?? DEFAULT_PROCESS.prefabricated;
      return {
        slug: item.slug,
        title: item.name,
        eyebrow: cat.name,
        tagline: item.summary,
        overview: `Our ${item.name.toLowerCase()} work combines disciplined preparation with durable materials suited for real-world site use. Because it sits within Aadvica Enterprises' ${cat.shortName.toLowerCase()} practice, we coordinate dimensions, finishes, and adjoining civil or fabrication work as one cohesive plan.`,
        backHref: `/services/${cat.slug}`,
        backLabel: cat.shortName,
        features: [
          ...item.highlights.map((h) => ({
            title: h,
            description: `Engineered and checked as part of our standard ${item.name.toLowerCase()} execution workflow.`,
          })),
          {
            title: "Project-Specific Quoting",
            description:
              "Specifications and pricing are tailored to your actual site measurements and finish preferences.",
          },
        ],
        process,
        faqs: buildFaqs(item.name, cat.slug === "prefabricated"),
      };
    }
  }

  return undefined;
}
