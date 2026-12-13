import { ProjectConfig } from "@/types";

export const drushikaImperialConfig: ProjectConfig = {
  slug: "drushika-imperial",
  name: "Drushika Imperial",
  officialTitle: "Drushika Imperial",
  location: "Puwarda Junarda, Super Corridor, Indore",
  tagline: "Flagship Plotted Township on Super Corridor",
  overview:
    "Drushika Real Estate's flagship plotted development in Puwarda Junarda, Super Corridor, Indore, featuring an expansive Entrance Plaza, Triangular Garden, sports courts, meditation alcove, and Lily Pond.",
  introVideo: "/media/projects/drushika-imperial/intro/intro.mp4",
  posterImage: "/media/projects/drushika-imperial/frames/frame_0000.webp",
  galleryImages: [
    "/media/projects/drushika-imperial/frames/frame_0010.webp",
    "/media/projects/drushika-imperial/frames/frame_0135.webp",
    "/media/projects/drushika-imperial/frames/frame_0170.webp",
  ],
  totalFrames: 186,
  scrollHeightVh: 520,
  lerpFactor: 0.15,
  persistentOverlayNote:
    "Subtle bottom-left scene captions in video; top-left and top-right corners are completely clear safe areas.",
  amenities: [
    "Grand Entrance Plaza & 12m/9m Side Entrance",
    "Triangular Garden & Fountain Seating",
    "Open Air Gym with Gazebo Seating",
    "Buddha Meditation Alcove",
    "Practice Cricket Pitch & Basketball Court",
    "Lush Green Garden, Jogging Track & Lily Pond",
  ],
  scenes: [
    {
      id: "entrance-plaza",
      eyebrow: "01 · Flagship Arrival",
      title: "Grand Entrance Plaza",
      description:
        "Classical pillars and wide landscaped approach welcoming residents to Drushika Imperial.",
      startFrame: 0,
      endFrame: 30,
      safeArea: "right",
      layoutVariant: "split-right",
      highlightTag: "Flagship Project",
    },
    {
      id: "triangular-garden",
      eyebrow: "02 · Landscaped Geometry",
      title: "Fountain & Triangular Garden",
      description:
        "Linear water channels, central fountains, and manicured green lawns.",
      startFrame: 31,
      endFrame: 61,
      safeArea: "top-right",
      layoutVariant: "split-right",
    },
    {
      id: "gym-gazebo",
      eyebrow: "03 · Wellness & Shade",
      title: "Open Air Gym & Gazebo Seating",
      description:
        "Outdoor fitness stations paired with a traditional domed gazebo for shaded rest.",
      startFrame: 62,
      endFrame: 92,
      safeArea: "top-left",
      layoutVariant: "split-left",
    },
    {
      id: "meditation",
      eyebrow: "04 · Community & Play",
      title: "Kids Play Area & Sandstone Gazebo",
      description:
        "Dedicated children's play area nestled beside the shaded sandstone gazebo.",
      startFrame: 93,
      endFrame: 123,
      safeArea: "top-right",
      layoutVariant: "bento-float",
    },
    {
      id: "sports-courts",
      eyebrow: "05 · Active Recreation",
      title: "Cricket Pitch & Basketball Court",
      description:
        "Dedicated outdoor practice cricket pitch and full basketball court amidst greenery.",
      startFrame: 124,
      endFrame: 154,
      safeArea: "top-left",
      layoutVariant: "split-left",
    },
    {
      id: "lily-pond",
      eyebrow: "06 · Waterfront Calm",
      title: "Jogging Track & Lily Pond Gazebo",
      description:
        "Curved garden walkways, fountain seating, and a radial gazebo overlooking the lily pond.",
      startFrame: 155,
      endFrame: 185,
      safeArea: "top-right",
      layoutVariant: "split-right",
    },
  ],
};
