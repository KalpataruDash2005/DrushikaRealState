import { ProjectConfig } from "@/types";

export const dahiraResidencyConfig: ProjectConfig = {
  slug: "dahira-residency",
  name: "Dahira Residency",
  officialTitle: "Dahira Residency (The Heera Residency)",
  location: "Puwarda Junarda, Super Corridor, Indore",
  tagline: "Refined Gated Plotted Living",
  overview:
    "Positioned in Puwarda Junarda along Indore's Super Corridor, Dahira Residency (The Heera Residency) offers well-planned gated residential plots with a domed gazebo, central park, and wide avenues.",
  introVideo: "/media/projects/dahira-residency/intro/intro.mp4",
  posterImage: "/media/projects/dahira-residency/frames/frame_0000.webp",
  galleryImages: [
    "/media/projects/dahira-residency/frames/frame_0005.webp",
    "/media/projects/dahira-residency/frames/frame_0025.webp",
    "/media/projects/dahira-residency/frames/frame_0075.webp",
  ],
  totalFrames: 115,
  scrollHeightVh: 430,
  lerpFactor: 0.18,
  persistentOverlayNote:
    "Top-right Drushika watermark; overlays anchored cleanly on the left and top-left.",
  amenities: [
    "Domed Glass & White Gazebo",
    "Aerial Gated Plot Layout",
    "Grand Entrance Gate",
    "Central Landscaped Park & Pergola",
    "Children's Play Zone",
    "Tiered Wall Fountain & Vertical Garden",
  ],
  scenes: [
    {
      id: "gazebo",
      eyebrow: "01 · Pavilion Landmark",
      title: "Domed Gazebo & Garden Court",
      description:
        "A signature domed pavilion surrounded by sculpted hedges and evening lighting.",
      startFrame: 0,
      endFrame: 13,
      safeArea: "left",
      layoutVariant: "split-left",
      highlightTag: "Puwarda Junarda",
    },
    {
      id: "aerial-plots",
      eyebrow: "02 · Master Plan",
      title: "Organized Aerial Plot Grid",
      description:
        "Sweeping aerial perspective of clearly divided residential plots and internal roads.",
      startFrame: 14,
      endFrame: 34,
      safeArea: "left",
      layoutVariant: "editorial-top",
    },
    {
      id: "gateway",
      eyebrow: "03 · Grand Entry",
      title: "Entrance Arch & Central Park",
      description:
        "Monumental entrance gateway leading into the lush central park and community lawn.",
      startFrame: 35,
      endFrame: 56,
      safeArea: "left",
      layoutVariant: "bento-float",
    },
    {
      id: "amenities",
      eyebrow: "04 · Lifestyle Spaces",
      title: "Play Zone, Fountain & Pergola",
      description:
        "Tiered stone fountain, shaded pergola walkways, vertical green wall, and kids play area.",
      startFrame: 57,
      endFrame: 90,
      safeArea: "left",
      layoutVariant: "split-left",
    },
    {
      id: "dusk-avenue",
      eyebrow: "05 · Dusk Perspective",
      title: "Illuminated Gateway & Plots",
      description:
        "Warm architectural lighting across the entrance arch and plotted avenues at dusk.",
      startFrame: 91,
      endFrame: 114,
      safeArea: "left",
      layoutVariant: "editorial-top",
    },
  ],
};
