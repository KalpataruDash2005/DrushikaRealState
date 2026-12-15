"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrandIntroLoader } from "@/components/layout/BrandIntroLoader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections/ContactSection";
import { EntranceHero } from "./EntranceHero";
import { AboutCurtain } from "./AboutCurtain";
import { ProjectChapters } from "./ProjectChapters";
import { FiveLandmarksSection } from "./FiveLandmarksSection";

gsap.registerPlugin(ScrollTrigger);

export function HomePageClient() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const useLenis = window.matchMedia(
      "(min-width: 1200px) and (min-height: 640px) and (min-aspect-ratio: 11/10) and (pointer: fine)"
    ).matches;

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (useLenis) {
      lenis = new Lenis({
        duration: 0.65,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      lenis.on("scroll", ScrollTrigger.update);

      tick = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    let resizeTimer = 0;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 180);
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);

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
