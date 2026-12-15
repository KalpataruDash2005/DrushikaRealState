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
  exactAddress?: string;
  developmentType?: string;
  tagline: string;
  overview: string;
  reraNumber?: string;
  brochureUrl?: string;
  officialOverview?: string;
  officialAmenities?: string[];
  connectivity?: string[];
  infrastructureSpecs?: string[];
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

export interface BlogCategory {
  name: string;
  slug: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  sourceUrl: string;
  date: string;
  modified: string;
  author: string;
  categories: BlogCategory[];
  featuredImage: string | null;
  excerpt: string;
  wordCount: number;
  content: string;
}

export interface EnquiryFormData {
  name: string;
  phone: string;
  project?: string;
  message: string;
}
