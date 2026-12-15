import type { Metadata } from "next";
import { ProjectExperiencePage } from "@/components/projects/ProjectExperiencePage";
import { drushikaImperialConfig } from "@/data/projects/drushika-imperial";

export const metadata: Metadata = {
  title: `${drushikaImperialConfig.officialTitle} | Drushika Real Estate`,
  description: drushikaImperialConfig.overview,
  alternates: {
    canonical: "/projects/drushika-imperial",
  },
};

export default function DrushikaImperialPage() {
  return <ProjectExperiencePage project={drushikaImperialConfig} />;
}
