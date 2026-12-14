import { ProjectConfig, ProjectSlug } from "@/types";
import { ayodhyapuramConfig } from "./ayodhyapuram";
import { vrindavanConfig } from "./vrindavan";
import { dahiraResidencyConfig } from "./dahira-residency";
import { drushikaPremiumConfig } from "./drushika-premium";
import { drushikaImperialConfig } from "./drushika-imperial";

// Canonical 5-chapter cinematic narrative order
export const ALL_PROJECTS: ProjectConfig[] = [
  ayodhyapuramConfig,
  vrindavanConfig,
  dahiraResidencyConfig,
  drushikaPremiumConfig,
  drushikaImperialConfig,
];

export const PROJECT_MAP: Record<ProjectSlug, ProjectConfig> = {
  ayodhyapuram: ayodhyapuramConfig,
  vrindavan: vrindavanConfig,
  "dahira-residency": dahiraResidencyConfig,
  "drushika-premium": drushikaPremiumConfig,
  "drushika-imperial": drushikaImperialConfig,
};

export function getProjectBySlug(slug: string): ProjectConfig | undefined {
  return PROJECT_MAP[slug as ProjectSlug];
}
