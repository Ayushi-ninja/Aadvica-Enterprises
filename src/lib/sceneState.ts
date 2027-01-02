export type SectionId =
  | "overview"
  | "interior"
  | "construction"
  | "delivery"
  | "projects"
  | "enquiry";

export interface SceneState {
  scrollProgress: number;
  activeSection: SectionId;
  // Structural layer animations (0..1)
  explode: number;
  roofLift: number;
  frontFade: number;
  deliveryProgress: number;
  nightMode: number;
  // Camera pose
  camX: number;
  camY: number;
  camZ: number;
  targetX: number;
  targetY: number;
  targetZ: number;
  // Model placement
  modelX: number;
  modelY: number;
  modelZ: number;
  modelRotY: number;
  modelScale: number;
  // Pointer parallax (-1..1)
  pointerX: number;
  pointerY: number;
}

export const sceneState: SceneState = {
  scrollProgress: 0,
  activeSection: "overview",
  explode: 0,
  roofLift: 0,
  frontFade: 0,
  deliveryProgress: 0,
  nightMode: 0,
  camX: 5.8,
  camY: 4.1,
  camZ: 9.2,
  targetX: 0,
  targetY: 1.25,
  targetZ: 0,
  modelX: 0,
  modelY: -0.78,
  modelZ: 0,
  modelRotY: -0.45,
  modelScale: 0.88,
  pointerX: 0,
  pointerY: 0,
};

type SectionListener = (section: SectionId) => void;
const listeners = new Set<SectionListener>();

export function subscribeActiveSection(fn: SectionListener): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function setActiveSection(section: SectionId) {
  if (sceneState.activeSection === section) return;
  sceneState.activeSection = section;
  listeners.forEach((fn) => fn(section));
}

export const PALETTE = {
  white: "#ffffff",
  plinth: "#e8edf4",
  plinthEdge: "#d4dce8",
  cassette: "#f4f7fb",
  wall: "#f8fafc",
  wallAlt: "#e9eff7",
  frameDark: "#141c2b",
  roofDark: "#1c2536",
  blue: "#0057ff",
  blueSoft: "#93b8ff",
  glass: "#bdd6ff",
  warmLit: "#ffd79a",
} as const;
