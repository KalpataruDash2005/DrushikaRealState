"use client";

import { useLenisScroll } from "@/lib/use-lenis-scroll";
import { BrandIntroLoader } from "@/components/layout/BrandIntroLoader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections/ContactSection";
import { EntranceHero } from "./EntranceHero";
import { AboutCurtain } from "./AboutCurtain";
import { ProjectChapters } from "./ProjectChapters";
import { FiveLandmarksSection } from "./FiveLandmarksSection";

export function HomePageClient() {
  useLenisScroll({
    mediaQuery:
      "(min-width: 1200px) and (min-height: 640px) and (min-aspect-ratio: 11/10) and (pointer: fine)",
    duration: 0.65,
  });

  return (
    <>
      <BrandIntroLoader />
      <Navbar />

      <main className="relative flex-1 bg-[#F6EDE2]">
        {/* Sticky Full-Screen Entrance Hero (z-0) */}
        <EntranceHero />

        {/* Editorial Curtain Rising Over Sticky Hero (z-20) */}
        <AboutCurtain />

        {/* Continuous Stacked Scroll Sequence: 5 Project Chapters -> Five Landmarks -> Enquiry Form -> Footer */}
        <div className="relative z-20">
          <ProjectChapters />

          <FiveLandmarksSection />

          <ContactSection isStacked />

          <Footer />
        </div>
      </main>
    </>
  );
}
