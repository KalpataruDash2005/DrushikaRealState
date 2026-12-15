export interface AppRoute {
  path: string;
  name: string;
  isProjectDetail?: boolean;
}

export const PRODUCTION_ROUTES: AppRoute[] = [
  { path: "/", name: "home" },
  { path: "/projects", name: "projects" },
  { path: "/about", name: "about" },
  { path: "/gallery", name: "gallery" },
  { path: "/contact", name: "contact" },
  {
    path: "/projects/drushika-imperial",
    name: "project-drushika-imperial",
    isProjectDetail: true,
  },
  {
    path: "/projects/drushika-premium",
    name: "project-drushika-premium",
    isProjectDetail: true,
  },
  {
    path: "/projects/ayodhyapuram",
    name: "project-ayodhyapuram",
    isProjectDetail: true,
  },
  {
    path: "/projects/dahira-residency",
    name: "project-dahira-residency",
    isProjectDetail: true,
  },
  {
    path: "/projects/vrindavan",
    name: "project-vrindavan",
    isProjectDetail: true,
  },
];

export const CORE_VISUAL_ROUTES: AppRoute[] = [
  { path: "/", name: "home" },
  { path: "/projects", name: "projects" },
  { path: "/about", name: "about" },
  { path: "/gallery", name: "gallery" },
  { path: "/contact", name: "contact" },
  {
    path: "/projects/drushika-imperial",
    name: "project-drushika-imperial",
    isProjectDetail: true,
  },
];
