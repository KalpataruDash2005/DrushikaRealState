export interface QaViewport {
  label: string;
  width: number;
  height: number;
  category: "mobile" | "foldable" | "tablet" | "desktop";
  hasTouch: boolean;
  isMobile: boolean;
  orientation: "portrait" | "landscape";
}

export const REQUIRED_VIEWPORTS: QaViewport[] = [
  { label: "320x568", width: 320, height: 568, category: "mobile", hasTouch: true, isMobile: true, orientation: "portrait" },
  { label: "320x640", width: 320, height: 640, category: "mobile", hasTouch: true, isMobile: true, orientation: "portrait" },
  { label: "344x882", width: 344, height: 882, category: "foldable", hasTouch: true, isMobile: true, orientation: "portrait" },
  { label: "360x800", width: 360, height: 800, category: "mobile", hasTouch: true, isMobile: true, orientation: "portrait" },
  { label: "375x812", width: 375, height: 812, category: "mobile", hasTouch: true, isMobile: true, orientation: "portrait" },
  { label: "390x844", width: 390, height: 844, category: "mobile", hasTouch: true, isMobile: true, orientation: "portrait" },
  { label: "412x915", width: 412, height: 915, category: "mobile", hasTouch: true, isMobile: true, orientation: "portrait" },
  { label: "430x932", width: 430, height: 932, category: "mobile", hasTouch: true, isMobile: true, orientation: "portrait" },
  { label: "440x956", width: 440, height: 956, category: "mobile", hasTouch: true, isMobile: true, orientation: "portrait" },
  { label: "480x854", width: 480, height: 854, category: "mobile", hasTouch: true, isMobile: true, orientation: "portrait" },
  { label: "600x960", width: 600, height: 960, category: "tablet", hasTouch: true, isMobile: false, orientation: "portrait" },
  { label: "673x841", width: 673, height: 841, category: "foldable", hasTouch: true, isMobile: false, orientation: "portrait" },
  { label: "768x1024", width: 768, height: 1024, category: "tablet", hasTouch: true, isMobile: false, orientation: "portrait" },
  { label: "820x1180", width: 820, height: 1180, category: "tablet", hasTouch: true, isMobile: false, orientation: "portrait" },
  { label: "1024x1366", width: 1024, height: 1366, category: "tablet", hasTouch: true, isMobile: false, orientation: "portrait" },
  { label: "1194x834", width: 1194, height: 834, category: "tablet", hasTouch: true, isMobile: false, orientation: "landscape" },
  { label: "1280x800", width: 1280, height: 800, category: "desktop", hasTouch: false, isMobile: false, orientation: "landscape" },
  { label: "1366x768", width: 1366, height: 768, category: "desktop", hasTouch: false, isMobile: false, orientation: "landscape" },
  { label: "1440x900", width: 1440, height: 900, category: "desktop", hasTouch: false, isMobile: false, orientation: "landscape" },
  { label: "1600x900", width: 1600, height: 900, category: "desktop", hasTouch: false, isMobile: false, orientation: "landscape" },
  { label: "1920x1080", width: 1920, height: 1080, category: "desktop", hasTouch: false, isMobile: false, orientation: "landscape" },
  { label: "2560x1440", width: 2560, height: 1440, category: "desktop", hasTouch: false, isMobile: false, orientation: "landscape" },
];

export const LANDSCAPE_HANDHELD_VIEWPORTS: QaViewport[] = [
  { label: "844x390-landscape", width: 844, height: 390, category: "mobile", hasTouch: true, isMobile: true, orientation: "landscape" },
  { label: "1024x768-landscape", width: 1024, height: 768, category: "tablet", hasTouch: true, isMobile: false, orientation: "landscape" },
  { label: "841x673-foldable-landscape", width: 841, height: 673, category: "foldable", hasTouch: true, isMobile: false, orientation: "landscape" },
];

export const KEY_VISUAL_VIEWPORTS: QaViewport[] = [
  REQUIRED_VIEWPORTS.find((v) => v.label === "390x844")!,
  REQUIRED_VIEWPORTS.find((v) => v.label === "430x932")!,
  REQUIRED_VIEWPORTS.find((v) => v.label === "768x1024")!,
  REQUIRED_VIEWPORTS.find((v) => v.label === "1024x1366")!,
  REQUIRED_VIEWPORTS.find((v) => v.label === "1280x800")!,
  REQUIRED_VIEWPORTS.find((v) => v.label === "1440x900")!,
];
