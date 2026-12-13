import { ProjectConfig } from "@/types";

export const vrindavanConfig: ProjectConfig = {
  slug: "vrindavan",
  name: "Drushika Vrindavan",
  officialTitle: "Drushika Vrindavan",
  location: "Near TCS Square, Super Corridor, Indore",
  tagline: "Where Devotion Meets Plotted Living",
  overview:
    "Located near TCS Square on Indore's Super Corridor, Drushika Vrindavan pairs gated residential plots with sandstone colonnades, landscaped vatikas, and devotional water features.",
  introVideo: "/media/projects/vrindavan/intro/intro.mp4",
  posterImage: "/media/projects/vrindavan/frames/frame_0000.webp",
  galleryImages: [
    "/media/projects/vrindavan/frames/frame_0005.webp",
    "/media/projects/vrindavan/frames/frame_0055.webp",
    "/media/projects/vrindavan/frames/frame_0145.webp",
  ],
  totalFrames: 160,
  scrollHeightVh: 500,
  lerpFactor: 0.16,
  persistentOverlayNote:
    "Top-right Drushika watermark; overlays positioned in left, top-left, or lower-right negative space.",
  amenities: [
    "Sandstone Entrance Gateway",
    "Children's Play Area & Open Gym",
    "Sandstone Colonnade & Lawns",
    "Shaded Botanical Walkways",
    "Central Pavilion & Illuminated Avenue",
    "Krishna Water Wall & Elephant Fountain",
  ],
  scenes: [
    {
      id: "entrance",
      eyebrow: "01 · Super Corridor Gateway",
      title: "Vrindavan Sandstone Entrance",
      description:
        "An inviting sandstone entrance gate opening onto wide landscaped avenues near TCS Square.",
      startFrame: 0,
      endFrame: 20,
      safeArea: "left",
      layoutVariant: "split-left",
      highlightTag: "Near TCS Square",
    },
    {
      id: "play-gym",
      eyebrow: "02 · Everyday Wellness",
      title: "Play Area & Open-Air Fitness",
      description:
        "Dedicated outdoor gym equipment and a sunlit children's play zone along paved walkways.",
      startFrame: 21,
      endFrame: 47,
      safeArea: "left",
      layoutVariant: "bento-float",
    },
    {
      id: "colonnade",
      eyebrow: "03 · Architectural Grace",
      title: "Sandstone Colonnade & Lawns",
      description:
        "Carved sandstone pillars and open green lawns framing serene community spaces.",
      startFrame: 48,
      endFrame: 78,
      safeArea: "left",
      layoutVariant: "editorial-top",
    },
    {
      id: "obelisk-walk",
      eyebrow: "04 · Botanical Trails",
      title: "Shaded Garden Walkways",
      description:
        "Tree-lined paths and flowering borders offering tranquil morning and evening walks.",
      startFrame: 79,
      endFrame: 98,
      safeArea: "right",
      layoutVariant: "split-right",
    },
    {
      id: "pavilion-avenue",
      eyebrow: "05 · Evening Calm",
      title: "Pavilion & Illuminated Avenue",
      description:
        "Warmly lit avenues and sandstone pavilions extending across the plotted township.",
      startFrame: 99,
      endFrame: 130,
      safeArea: "left",
      layoutVariant: "split-left",
    },
    {
      id: "krishna-fountain",
      eyebrow: "06 · Sacred Centerpiece",
      title: "Krishna Water Wall & Elephant Fountain",
      description:
        "Illuminated devotional water wall and sculpted elephant fountains in the evening courtyard.",
      startFrame: 131,
      endFrame: 159,
      safeArea: "top-left",
      layoutVariant: "bento-float",
    },
  ],
};
