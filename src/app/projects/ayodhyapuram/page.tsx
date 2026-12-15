import type { Metadata } from "next";
import { ProjectExperiencePage } from "@/components/projects/ProjectExperiencePage";
import { ayodhyapuramConfig } from "@/data/projects/ayodhyapuram";

export const metadata: Metadata = {
  title: `${ayodhyapuramConfig.officialTitle} | Drushika Real Estate`,
  description: ayodhyapuramConfig.overview,
  alternates: {
    canonical: "/projects/ayodhyapuram",
  },
};

export default function AyodhyapuramPage() {
  return <ProjectExperiencePage project={ayodhyapuramConfig} />;
}
