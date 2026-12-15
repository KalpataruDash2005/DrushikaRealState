import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectChapters } from "@/components/homepage/ProjectChapters";

export const metadata: Metadata = {
  title: "Gallery | Drushika Real Estate",
  description:
    "Visual walkthrough gallery of Drushika Real Estate residential plotted townships across Indore.",
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F6EDE2] pt-20">
        <ProjectChapters />
      </main>
      <Footer />
    </>
  );
}
