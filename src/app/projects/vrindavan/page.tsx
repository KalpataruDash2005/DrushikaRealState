import type { Metadata } from "next";
import { ProjectExperiencePage } from "@/components/projects/ProjectExperiencePage";
import { vrindavanConfig } from "@/data/projects/vrindavan";

export const metadata: Metadata = {
  title: `${vrindavanConfig.officialTitle} | Drushika Real Estate`,
  description: vrindavanConfig.overview,
  alternates: {
    canonical: "/projects/vrindavan",
  },
};

export default function VrindavanPage() {
  return <ProjectExperiencePage project={vrindavanConfig} />;
}
