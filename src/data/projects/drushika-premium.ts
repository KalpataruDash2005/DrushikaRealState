import { ProjectConfig } from "@/types";

export const drushikaPremiumConfig: ProjectConfig = {
  slug: "drushika-premium",
  name: "Drushika Premium",
  officialTitle: "Drushika Premium",
  location: "Puwarda Junarda, Super Corridor, Indore",
  exactAddress: "Super Corridor, RR36+VR, Puwarda Junarda, Madhya Pradesh 453112",
  developmentType: "Residential Plotting Project",
  tagline: "Contemporary Plotted Living",
  overview:
    "A contemporary gated plotted development in Puwarda Junarda, Super Corridor, featuring 12m palm-lined concrete roads, tensile-canopy lawns, Amber Park, and jogging tracks.",
  reraNumber: "P-IND-25-6060",
  officialOverview:
    "Drushika Premium is a thoughtfully planned residential plotting project that combines prime location, modern infrastructure, and strong investment potential. Designed for those who seek a secure and future-ready lifestyle, it offers well-developed plots, excellent connectivity, and the trust of Drushika Real Estate—making it the perfect destination for your dream home and long-term growth.",
  connectivity: [
    "Located at Puwarda Junarda, Super Corridor (Plus Code: RR36+VR, MP 453112)",
    "Part of Drushika's Super Corridor residential cluster",
  ],
  infrastructureSpecs: [
    "9m and 12m wide internal roads",
    "Designated plot boundaries & signage / direction boards",
    "Elegant gates with security guard cabin, 24x7 security & CCTV surveillance",
    "LED fountains, theme landscaping, jogging track & open-air theatre",
  ],
  brochureUrl:
    "https://www.drushikarealestate.com/wp-content/uploads/2025/12/Drushika-Premium-Brochure-pdf.pdf",
  officialAmenities: [
    "Kids Play Area",
    "Gazebos",
    "Lush Lawn",
    "Jogging Track",
    "Elegant Gates With Security Guard Cabin",
    "Designer Street Light",
    "24x7 CCTV Surveillance",
    "9m and 12m Wide Roads",
    "Iconic Feature Wall Stylish Ambience",
    "Security 24x7",
    "Open Air Gym and Fitness Area",
    "Open Air Theatre For Functions",
    "Signages and Direction Boards",
    "Designated Plot Boundaries",
    "LED Fountains / Theme Landscaping",
  ],
  introVideo: "/media/projects/drushika-premium/intro/intro.mp4",
  posterImage: "/media/projects/drushika-premium/frames/frame_0000.webp",
  galleryImages: [
    "/media/projects/drushika-premium/frames/frame_0032.webp",
    "/media/projects/drushika-premium/frames/frame_0060.webp",
    "/media/projects/drushika-premium/frames/frame_0145.webp",
  ],
  totalFrames: 158,
  scrollHeightVh: 490,
  lerpFactor: 0.16,
  persistentOverlayNote:
    "Top-right Drushika watermark; overlays positioned in left and top-left negative space.",
  amenities: [
    "Tensile Canopy Lawns & Sculpted Green Mounds",
    "Children's Play Zone",
    "Drushika Premium Modern Gateway",
    "12m Wide Palm-Lined Concrete Roads",
    "Jogging Track & Pergola Walkways",
    "Amber Park Dusk Promenade",
  ],
  scenes: [
    {
      id: "canopy-play",
      eyebrow: "01 · Contemporary Greens",
      title: "Tensile Canopies & Play Zone",
      description:
        "Architectural shade canopies over manicured green lawns and an active children's play area.",
      startFrame: 0,
      endFrame: 22,
      safeArea: "left",
      layoutVariant: "split-left",
      highlightTag: "12m Concrete Roads",
    },
    {
      id: "aerial-layout",
      eyebrow: "02 · Master Layout",
      title: "Aerial Plotted Grid",
      description:
        "Top-down perspective of neatly aligned residential plots and green park pockets.",
      startFrame: 23,
      endFrame: 44,
      safeArea: "left",
      layoutVariant: "editorial-top",
    },
    {
      id: "premium-gate",
      eyebrow: "03 · Arrival",
      title: "Drushika Premium Gateway",
      description:
        "Modern architectural entrance gate with landscaped median planters and security.",
      startFrame: 45,
      endFrame: 70,
      safeArea: "left",
      layoutVariant: "bento-float",
    },
    {
      id: "palm-avenue",
      eyebrow: "04 · Infrastructure",
      title: "Palm-Lined 12m Concrete Road",
      description:
        "Wide, sunlit concrete avenues bordered by palm trees and flowering shrubs.",
      startFrame: 71,
      endFrame: 96,
      safeArea: "left",
      layoutVariant: "split-left",
    },
    {
      id: "pergola-park",
      eyebrow: "05 · Recreation",
      title: "Jogging Track & Pergola Walkways",
      description:
        "Ivy-draped pergolas, water fountains, and sculpted green mounds for daily recreation.",
      startFrame: 97,
      endFrame: 133,
      safeArea: "left",
      layoutVariant: "bento-float",
    },
    {
      id: "amber-park",
      eyebrow: "06 · Evening Promenade",
      title: "Amber Park at Dusk",
      description:
        "Illuminated evening walkways along Amber Park's contemporary boundary colonnade.",
      startFrame: 134,
      endFrame: 157,
      safeArea: "top-left",
      layoutVariant: "editorial-top",
    },
  ],
};
