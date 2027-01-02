import React from "react";

export type ArtVariant =
  | "prefabricated"
  | "interior"
  | "fabrication"
  | "civil"
  | "homes"
  | "offices"
  | "cafes"
  | "resorts"
  | "gallery-1"
  | "gallery-2"
  | "gallery-3";

interface IllustrativeArtProps {
  variant: ArtVariant;
  className?: string;
  label?: string;
}

const PALETTES: Record<
  ArtVariant,
  { bg1: string; bg2: string; poly1: string; poly2: string; poly3: string; accent: string }
> = {
  prefabricated: { bg1: "#0f172a", bg2: "#1e293b", poly1: "#334155", poly2: "#475569", poly3: "#64748b", accent: "#f59e0b" },
  interior: { bg1: "#f1f5f9", bg2: "#e2e8f0", poly1: "#cbd5e1", poly2: "#94a3b8", poly3: "#475569", accent: "#0f172a" },
  fabrication: { bg1: "#111827", bg2: "#1f2937", poly1: "#374151", poly2: "#4b5563", poly3: "#9ca3af", accent: "#38bdf8" },
  civil: { bg1: "#e2e8f0", bg2: "#cbd5e1", poly1: "#64748b", poly2: "#475569", poly3: "#334155", accent: "#d97706" },
  homes: { bg1: "#0f172a", bg2: "#1e3a5f", poly1: "#334155", poly2: "#475569", poly3: "#94a3b8", accent: "#fbbf24" },
  offices: { bg1: "#1e293b", bg2: "#0f172a", poly1: "#475569", poly2: "#64748b", poly3: "#cbd5e1", accent: "#38bdf8" },
  cafes: { bg1: "#1c1917", bg2: "#292524", poly1: "#57534e", poly2: "#78716c", poly3: "#a8a29e", accent: "#f97316" },
  resorts: { bg1: "#0c4a6e", bg2: "#0f172a", poly1: "#0369a1", poly2: "#0284c7", poly3: "#38bdf8", accent: "#fde68a" },
  "gallery-1": { bg1: "#0f172a", bg2: "#1e293b", poly1: "#334155", poly2: "#64748b", poly3: "#94a3b8", accent: "#f59e0b" },
  "gallery-2": { bg1: "#1e293b", bg2: "#334155", poly1: "#475569", poly2: "#64748b", poly3: "#cbd5e1", accent: "#38bdf8" },
  "gallery-3": { bg1: "#0f172a", bg2: "#172554", poly1: "#1e3a8a", poly2: "#3b82f6", poly3: "#93c5fd", accent: "#fbbf24" },
};

export function IllustrativeArt({
  variant,
  className = "h-48 w-full",
  label = "Illustrative",
}: IllustrativeArtProps) {
  const p = PALETTES[variant];
  const gradId = `grad-${variant}`;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 600 320"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full block"
        role="img"
        aria-label={`${variant} low-poly illustration (${label})`}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={p.bg1} />
            <stop offset="100%" stopColor={p.bg2} />
          </linearGradient>
        </defs>
        <rect width="600" height="320" fill={`url(#${gradId})`} />
        {/* Low-poly geometric architectural planes */}
        <polygon points="0,320 180,180 340,320" fill={p.poly1} opacity="0.55" />
        <polygon points="180,180 420,120 340,320" fill={p.poly2} opacity="0.65" />
        <polygon points="340,320 420,120 600,260 600,320" fill={p.poly3} opacity="0.45" />
        {/* Modular structure silhouette */}
        <polygon points="150,240 290,175 430,240 290,285" fill={p.poly2} opacity="0.9" />
        <polygon points="150,240 150,150 290,95 290,175" fill={p.poly1} />
        <polygon points="290,175 290,95 430,150 430,240" fill={p.poly3} opacity="0.85" />
        {/* Accent roof / window line */}
        <polygon points="140,152 290,82 440,152 290,110" fill={p.accent} opacity="0.9" />
        <rect x="200" y="162" width="38" height="30" rx="2" fill={p.accent} opacity="0.75" />
        <rect x="342" y="162" width="44" height="30" rx="2" fill={p.accent} opacity="0.55" />
        {/* Ground plane grid accent */}
        <line x1="60" y1="268" x2="540" y2="268" stroke={p.accent} strokeWidth="1" opacity="0.3" />
      </svg>
      <span className="pointer-events-none absolute bottom-2 right-2 rounded bg-black/60 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/90 backdrop-blur-sm">
        {label}
      </span>
    </div>
  );
}
