import imperialManifest from "../../public/media/chapters/drushika-imperial/manifest.json";
import ayodhyapuramManifest from "../../public/media/chapters/ayodhyapuram/manifest.json";
import vrindavanManifest from "../../public/media/chapters/vrindavan/manifest.json";
import premiumManifest from "../../public/media/chapters/drushika-premium/manifest.json";
import dahiraManifest from "../../public/media/chapters/dahira-residency/manifest.json";
import { ProjectSlug } from "@/types";

export interface ChapterKeyframe {
  index: number;
  sceneId: string;
  sceneTitle: string;
  src: string;
  sourceFilename: string;
  selectedFilename: string;
  enhancementMethod: string;
  qualityScore: number;
  timestampSec: number;
  sizeKb: number;
}

export interface ChapterManifest {
  project: string;
  slug: ProjectSlug;
  totalKeyframes: number;
  nanoBananaCount: number;
  keyframes: ChapterKeyframe[];
}

export const CHAPTER_MANIFESTS: Record<ProjectSlug, ChapterManifest> = {
  "drushika-imperial": imperialManifest as ChapterManifest,
  ayodhyapuram: ayodhyapuramManifest as ChapterManifest,
  vrindavan: vrindavanManifest as ChapterManifest,
  "drushika-premium": premiumManifest as ChapterManifest,
  "dahira-residency": dahiraManifest as ChapterManifest,
};
