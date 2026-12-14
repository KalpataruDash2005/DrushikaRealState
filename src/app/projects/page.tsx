import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FiveLandmarksSection } from "@/components/homepage/FiveLandmarksSection";

export const metadata: Metadata = {
  title: "Projects | Drushika Real Estate",
  description:
    "Explore all five Drushika Real Estate plotted township developments in Indore: Ayodhyapuram, Vrindavan, Dahira Residency, Drushika Premium, and Drushika Imperial.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F6EDE2] pt-20">
        <FiveLandmarksSection />
      </main>
      <Footer />
    </>
  );
}
