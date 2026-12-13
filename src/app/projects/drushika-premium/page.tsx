import type { Metadata } from "next";
import { ProjectExperiencePage } from "@/components/projects/ProjectExperiencePage";
import { drushikaPremiumConfig } from "@/data/projects/drushika-premium";

export const metadata: Metadata = {
  title: `${drushikaPremiumConfig.officialTitle} | Drushika Real Estate`,
  description: drushikaPremiumConfig.overview,
};

export default function DrushikaPremiumPage() {
  return <ProjectExperiencePage project={drushikaPremiumConfig} />;
}
