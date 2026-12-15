import type { Metadata } from "next";
import { ProjectExperiencePage } from "@/components/projects/ProjectExperiencePage";
import { dahiraResidencyConfig } from "@/data/projects/dahira-residency";

export const metadata: Metadata = {
  title: `${dahiraResidencyConfig.officialTitle} | Drushika Real Estate`,
  description: dahiraResidencyConfig.overview,
  alternates: {
    canonical: "/projects/dahira-residency",
  },
};

export default function DahiraResidencyPage() {
  return <ProjectExperiencePage project={dahiraResidencyConfig} />;
}
