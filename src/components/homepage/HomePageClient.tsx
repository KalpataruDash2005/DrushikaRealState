"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
import { ChapterProgressHud } from "./ChapterProgressHud";

gsap.registerPlugin(ScrollTrigger);

export function HomePageClient() {
  const [activeChapterIdx, setActiveChapterIdx] = useState(-1);
  const chapterProgressRef = useRef(0);

  const handleActiveChapterChange = useCallback((chIdx: number) => {
    setActiveChapterIdx(chIdx);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <BrandIntroLoader />
      <Navbar />

      <main className="relative flex-1 bg-[#F8F5EC]">
        {/* Sticky Full-Screen Entrance Hero (z-0) */}
        <EntranceHero />

        {/* Editorial Curtain Rising Over Sticky Hero (z-20) */}
        <AboutCurtain />

        {/* Five Consecutive Cinematic Project Chapters */}
        <ProjectChapters
          onActiveChapterChange={handleActiveChapterChange}
          activeChapterProgressRef={chapterProgressRef}
        />

        {/* Contact & Footer */}
        <div className="relative z-20">
          <ContactSection />
        </div>
      </main>

      <div className="relative z-20">
        <Footer />
      </div>

      <ChapterProgressHud
        activeChapterIdx={activeChapterIdx}
        chapterProgressRef={chapterProgressRef}
      />
    </>
  );
}
