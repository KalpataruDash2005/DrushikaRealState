"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface UseLenisScrollOptions {
  mediaQuery: string;
  duration: number;
}

/**
 * Initializes smooth scrolling via Lenis synced with GSAP ScrollTrigger
 * when reduced-motion is off and the viewport matches the given media query.
 */
export function useLenisScroll({ mediaQuery, duration }: UseLenisScrollOptions): void {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const useLenis = window.matchMedia(mediaQuery).matches;

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (useLenis) {
      lenis = new Lenis({
        duration,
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
  }, [mediaQuery, duration]);
}
