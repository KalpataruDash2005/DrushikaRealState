export type ProjectSlug =
  | "ayodhyapuram"
  | "vrindavan"
  | "dahira-residency"
  | "drushika-premium"
  | "drushika-imperial";

export type SceneSafeArea = "left" | "top-left" | "right" | "top-right";

export type SceneLayoutVariant =
  | "split-left"
  | "split-right"
  | "editorial-top"
  | "bento-float";

export interface ProjectScene {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  startFrame: number;
  endFrame: number;
  safeArea: SceneSafeArea;
  layoutVariant: SceneLayoutVariant;
  highlightTag?: string;
}

export interface ProjectConfig {
  slug: ProjectSlug;
  name: string;
  officialTitle: string;
  location: string;
  tagline: string;
  overview: string;
  introVideo: string;
  posterImage: string;
  galleryImages: string[];
  totalFrames: number;
  scrollHeightVh: number;
  lerpFactor: number;
  persistentOverlayNote: string;
  amenities: string[];
  scenes: ProjectScene[];
}

export interface EnquiryFormData {
  name: string;
  phone: string;
  project?: string;
  message: string;
}
