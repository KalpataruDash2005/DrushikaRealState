import { ProjectConfig } from "@/types";

export const ayodhyapuramConfig: ProjectConfig = {
  slug: "ayodhyapuram",
  name: "Drushika Ayodhyapuram",
  officialTitle: "Drushika Ayodhyapuram",
  location: "Sanwer Road / Mundla Husain, Indore",
  tagline: "Heritage-Inspired Plotted Living",
  overview:
    "A thoughtfully planned residential plotted community on Sanwer Road, Indore, blending sandstone heritage architecture, open-air cultural spaces, and organized plot layouts.",
  introVideo: "/media/projects/ayodhyapuram/intro/intro.mp4",
  posterImage: "/media/projects/ayodhyapuram/frames/frame_0000.webp",
  galleryImages: [
    "/media/projects/ayodhyapuram/frames/frame_0008.webp",
    "/media/projects/ayodhyapuram/frames/frame_0070.webp",
    "/media/projects/ayodhyapuram/frames/frame_0160.webp",
  ],
  totalFrames: 187,
  scrollHeightVh: 540,
  lerpFactor: 0.14,
  persistentOverlayNote:
    "Top-right Drushika mark & bottom-left feature labels; overlays placed in left/top-left negative space.",
  amenities: [
    "Grand Sandstone Entrance Gate",
    "Lamp-Lined Entry Avenue",
    "Open Air Theatre & Heritage Sculptures",
    "Fountain Plaza & Overhead Water Tower",
    "Open Air Gym",
    "Sacred Courtyard & Heritage Gazebo",
    "Demarcated Plot Rows & Internal Roads",
  ],
  scenes: [
    {
      id: "entrance",
      eyebrow: "01 · Grand Arrival",
      title: "Sandstone Gateway & Heritage Presence",
      description:
        "An imposing sandstone-toned entrance gate welcomes residents into a calm, structured plotted neighborhood.",
      startFrame: 0,
      endFrame: 20,
      safeArea: "left",
      layoutVariant: "split-left",
      highlightTag: "Sanwer Road, Indore",
    },
    {
      id: "avenue",
      eyebrow: "02 · Entry Boulevard",
      title: "Lamp-Lined Avenue",
      description:
        "Wide internal roads framed by ornamental street lamps and sculpted boundary pillars.",
      startFrame: 21,
      endFrame: 41,
      safeArea: "left",
      layoutVariant: "editorial-top",
    },
    {
      id: "theatre",
      eyebrow: "03 · Cultural Gathering",
      title: "Open Air Theatre & Sculptures",
      description:
        "Stepped sandstone seating and heritage sculptures crafted for community evenings.",
      startFrame: 42,
      endFrame: 62,
      safeArea: "top-left",
      layoutVariant: "bento-float",
    },
    {
      id: "fountain",
      eyebrow: "04 · Central Landmark",
      title: "Fountain Plaza & Water Tower",
      description:
        "Landscaped fountain gardens anchored by the architectural overhead water tower.",
      startFrame: 63,
      endFrame: 88,
      safeArea: "left",
      layoutVariant: "split-left",
    },
    {
      id: "gym-courtyard",
      eyebrow: "05 · Active & Sacred",
      title: "Open Air Gym & Sacred Courtyard",
      description:
        "Outdoor fitness stations alongside a symmetrical landscaped courtyard.",
      startFrame: 89,
      endFrame: 119,
      safeArea: "top-left",
      layoutVariant: "bento-float",
    },
    {
      id: "gazebo",
      eyebrow: "06 · Serenity",
      title: "Heritage Gazebo & Shaded Grounds",
      description:
        "Carved pavilions and tree-shaded seating alcoves surrounded by flowering beds.",
      startFrame: 120,
      endFrame: 145,
      safeArea: "left",
      layoutVariant: "split-left",
    },
    {
      id: "plots",
      eyebrow: "07 · Master Layout",
      title: "Organized Residential Plots",
      description:
        "Clearly demarcated empty plots arranged along wide internal crossroads.",
      startFrame: 146,
      endFrame: 186,
      safeArea: "top-left",
      layoutVariant: "editorial-top",
    },
  ],
};
