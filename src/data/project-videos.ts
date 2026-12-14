import { ProjectSlug } from "@/types";

export interface ProjectVideoSource {
  slug: ProjectSlug;
  filename: string;
  src: string;
  masterSrc: string;
  poster: string;
  width: number;
  height: number;
  fps: number;
  durationSec: number;
  sizeMb: number;
}

export const PROJECT_VIDEO_MAP: Record<ProjectSlug, ProjectVideoSource> = {
  "drushika-imperial": {
    slug: "drushika-imperial",
    filename: "Drushika Imperial Walkthrough_ Discover Luxurious Living in the Heart of Indore1.mp4",
    src: "/videos/web/drushika-imperial.mp4",
    masterSrc: encodeURI(
      "/videos/Drushika Imperial Walkthrough_ Discover Luxurious Living in the Heart of Indore1.mp4"
    ),
    poster: "/media/chapters/drushika-imperial/kf_001.webp",
    width: 1920,
    height: 1080,
    fps: 30.0,
    durationSec: 60.0,
    sizeMb: 67.1,
  },
  ayodhyapuram: {
    slug: "ayodhyapuram",
    filename: "Ayodhyapuram Walkthrough.mp4",
    src: "/videos/web/ayodhyapuram.mp4",
    masterSrc: encodeURI("/videos/Ayodhyapuram Walkthrough.mp4"),
    poster: "/media/chapters/ayodhyapuram/kf_002.webp",
    width: 1920,
    height: 1080,
    fps: 30.0,
    durationSec: 60.0,
    sizeMb: 71.67,
  },
  vrindavan: {
    slug: "vrindavan",
    filename: "Drushika Vrindavan Walkthrough _ Where Devotion Meets Lifestyle _ Premium Plots in Indore.mp4",
    src: "/videos/web/vrindavan.mp4",
    masterSrc: encodeURI(
      "/videos/Drushika Vrindavan Walkthrough _ Where Devotion Meets Lifestyle _ Premium Plots in Indore.mp4"
    ),
    poster: "/media/chapters/vrindavan/kf_004.webp",
    width: 1920,
    height: 1080,
    fps: 30.0,
    durationSec: 64.0,
    sizeMb: 47.51,
  },
  "drushika-premium": {
    slug: "drushika-premium",
    filename: "Drushika Premium Walkthrough _ Smartly Planned Residential Project by Drushika Real Estate.mp4",
    src: "/videos/web/drushika-premium.mp4",
    masterSrc: encodeURI(
      "/videos/Drushika Premium Walkthrough _ Smartly Planned Residential Project by Drushika Real Estate.mp4"
    ),
    poster: "/media/chapters/drushika-premium/kf_002.webp",
    width: 1920,
    height: 1080,
    fps: 30.0,
    durationSec: 60.0,
    sizeMb: 67.44,
  },
  "dahira-residency": {
    slug: "dahira-residency",
    filename: "The Heera Residency Walkthrough Premium Plotted Living at Super Corridor Indore Drushika Group.mp4",
    src: encodeURI(
      "/videos/The Heera Residency Walkthrough Premium Plotted Living at Super Corridor Indore Drushika Group.mp4"
    ),
    masterSrc: encodeURI(
      "/videos/The Heera Residency Walkthrough Premium Plotted Living at Super Corridor Indore Drushika Group.mp4"
    ),
    poster: "/media/chapters/dahira-residency/kf_001.webp",
    width: 1920,
    height: 1080,
    fps: 30.0,
    durationSec: 60.3,
    sizeMb: 27.62,
  },
};
