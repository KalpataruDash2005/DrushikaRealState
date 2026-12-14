"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight } from "lucide-react";
import { clamp } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function EntranceHero() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const heroCopyRef = useRef<HTMLDivElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);
  const bgScrimRef = useRef<HTMLDivElement | null>(null);
  const skyBackdropRef = useRef<HTMLDivElement | null>(null);
  const outlineSvgRef = useRef<SVGSVGElement | null>(null);
  const maskedSvgRef = useRef<SVGSVGElement | null>(null);
  const cloudLeftRef = useRef<HTMLDivElement | null>(null);
  const cloudRightRef = useRef<HTMLDivElement | null>(null);
  const cloudVeilRef = useRef<HTMLDivElement | null>(null);

  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const actionsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Initial entrance animation for Hero Copy
      const introTl = gsap.timeline({ delay: 0.2 });
      introTl
        .fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
        )
        .fromTo(
          headingRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.75, ease: "power4.out" },
          "-=0.35"
        )
        .fromTo(
          descRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" },
          "-=0.45"
        )
        .fromTo(
          actionsRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          "-=0.4"
        );

      // Coordinated First-Scroll Cinematic Brand Reveal (Hero -> Outline -> Image-Filled -> Clouds)
      ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;

          // 1. Hero copy exits cleanly (0.05 -> 0.23)
          const heroOut = clamp((p - 0.05) / 0.18, 0, 1);
          if (heroCopyRef.current) {
            heroCopyRef.current.style.opacity = (1 - heroOut).toFixed(3);
            heroCopyRef.current.style.transform = `translate3d(0, ${(-heroOut * 28).toFixed(1)}px, 0)`;
            heroCopyRef.current.style.pointerEvents = heroOut > 0.5 ? "none" : "auto";
          }
          if (scrollHintRef.current) {
            scrollHintRef.current.style.opacity = (1 - heroOut * 1.4).toFixed(3);
          }

          // 2. Stage A: Outlined DRUSHIKA / REAL ESTATE over architectural visual (0.18 -> 0.60)
          const outlineIn = clamp((p - 0.18) / 0.18, 0, 1);
          const outlineOut = clamp((p - 0.46) / 0.14, 0, 1);
          const outlineOp = outlineIn * (1 - outlineOut);
          if (outlineSvgRef.current) {
            outlineSvgRef.current.style.opacity = outlineOp.toFixed(3);
            const scale = 0.94 + outlineIn * 0.06;
            outlineSvgRef.current.style.transform = `scale(${scale.toFixed(4)})`;
          }
          if (bgScrimRef.current) {
            bgScrimRef.current.style.opacity = (0.12 + outlineIn * 0.26).toFixed(3);
          }

          // 3. Stage B: Deep Charcoal-Olive backdrop + Image-Filled SVG Mask DRUSHIKA (0.42 -> 1.00)
          const maskIn = clamp((p - 0.42) / 0.2, 0, 1);
          const maskOut = clamp((p - 0.85) / 0.15, 0, 1);
          if (skyBackdropRef.current) {
            skyBackdropRef.current.style.opacity = maskIn.toFixed(3);
          }
          if (maskedSvgRef.current) {
            const mOp = maskIn * (1 - maskOut * 0.25);
            maskedSvgRef.current.style.opacity = mOp.toFixed(3);
            const mScale = 0.97 + maskIn * 0.03 + maskOut * 0.02;
            maskedSvgRef.current.style.transform = `scale(${mScale.toFixed(4)})`;
          }

          // 4. Stage C: Subtle bottom Warm Ivory mist framing the transition into AboutCurtain
          const cloudIn = clamp((p - 0.72) / 0.28, 0, 1);
          if (cloudLeftRef.current) {
            cloudLeftRef.current.style.opacity = (cloudIn * 0.38).toFixed(3);
            cloudLeftRef.current.style.transform = `translate3d(${((1 - cloudIn) * -14).toFixed(2)}%, ${((1 - cloudIn) * 6).toFixed(2)}%, 0) scale(${(0.96 + cloudIn * 0.08).toFixed(3)})`;
          }
          if (cloudRightRef.current) {
            cloudRightRef.current.style.opacity = (cloudIn * 0.38).toFixed(3);
            cloudRightRef.current.style.transform = `translate3d(${((1 - cloudIn) * 14).toFixed(2)}%, ${((1 - cloudIn) * 8).toFixed(2)}%, 0) scale(${(0.96 + cloudIn * 0.08).toFixed(3)})`;
          }
          if (cloudVeilRef.current) {
            const veil = clamp((p - 0.8) / 0.2, 0, 1) * 0.24;
            cloudVeilRef.current.style.opacity = veil.toFixed(3);
          }
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} className="relative z-10 h-[235vh] w-full">
      <section
        id="hero"
        aria-label="Drushika Real Estate grand entrance"
        className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#DDE6EE]"
      >
        {/* Base Architectural Entrance Image */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <Image
            src="/images/drushika-hero-entrance.webp"
            alt="Drushika Real Estate golden-hour architectural entrance gate with natural landscaping and carved Om feature"
            fill
            priority
            quality={100}
            sizes="100vw"
            className="object-cover object-[58%_bottom] lg:object-center"
          />
        </div>

        {/* Dynamic scrim for outline stage legibility */}
        <div
          ref={bgScrimRef}
          style={{ opacity: 0.12 }}
          className="pointer-events-none absolute inset-0 z-[5] bg-[#131920]"
        />

        {/* Seamless radial upper-left sky scrim behind hero typography only */}
        <div className="pointer-events-none absolute inset-0 z-[6] bg-[radial-gradient(ellipse_at_top_left,rgba(15,24,36,0.48)_0%,rgba(15,24,36,0.16)_36%,transparent_64%)]" />

        {/* Stage B Architectural Deep Charcoal-Olive Backdrop for High-Contrast Wordmark */}
        <div
          ref={skyBackdropRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#25251F] via-[#2B2F23] to-[#25251F]"
        />

        {/* Hero Typography Positioned in Clean Upper-Left Sky Region */}
        <div
          ref={heroCopyRef}
          className="relative z-20 mx-auto flex h-full max-w-[1600px] flex-col justify-between px-5 pt-24 pb-8 sm:px-10 sm:pt-28 lg:px-12 lg:pt-32 lg:pb-12"
        >
          <div className="max-w-xl">
            <p
              ref={eyebrowRef}
              className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F4F0E5] drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] sm:text-xs"
            >
              Plotted Communities by Drushika
            </p>

            <h1
              ref={headingRef}
              className="mt-3.5 font-serif text-[clamp(2.75rem,5.4vw,4.85rem)] font-medium leading-[0.98] tracking-[-0.015em] text-[#FFFFFF] drop-shadow-[0_2px_16px_rgba(0,0,0,0.38)]"
            >
              Find Your Ground.
            </h1>

            <p
              ref={descRef}
              className="mt-4 max-w-md font-sans text-sm font-normal leading-[1.65] text-[#F4F0E5]/95 drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)] sm:text-base"
            >
              Thoughtfully planned plotted communities. A more considered way to
              build your future.
            </p>

            <div
              ref={actionsRef}
              className="mt-7 flex flex-wrap items-center gap-5 sm:gap-7"
            >
              <a
                href="#chapter-01"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F4F0E5] px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#25251F] shadow-md transition-all duration-300 hover:bg-[#FFFFFF]"
              >
                <span>Explore Our Projects</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#about"
                className="border-b border-[#F4F0E5]/85 pb-1 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#FFFFFF] drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] transition-colors hover:border-[#B68B68] hover:text-[#F4F0E5]"
              >
                Discover Drushika
              </a>
            </div>
          </div>

          <div
            ref={scrollHintRef}
            className="hidden items-center gap-2 self-end rounded-full border border-[#F4F0E5]/35 bg-[#25251F]/45 px-4 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F4F0E5] backdrop-blur-sm sm:inline-flex"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3 w-3 animate-bounce" />
          </div>
        </div>

        {/* STAGE A: Thin Outlined DRUSHIKA / REAL ESTATE SVG */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 sm:px-8">
          <svg
            ref={outlineSvgRef}
            viewBox="0 0 1200 320"
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="w-[94vw] max-w-[1200px] will-change-transform"
          >
            <text
              x="600"
              y="176"
              textAnchor="middle"
              fill="transparent"
              stroke="#F4F0E5"
              strokeWidth="1.5"
              letterSpacing="22"
              style={{
                fontFamily: "var(--font-serif), Georgia, serif",
                fontSize: "164px",
                fontWeight: 500,
              }}
            >
              DRUSHIKA
            </text>
            <text
              x="600"
              y="236"
              textAnchor="middle"
              fill="transparent"
              stroke="#F4F0E5"
              strokeWidth="0.9"
              letterSpacing="18"
              style={{
                fontFamily: "var(--font-sans), system-ui, sans-serif",
                fontSize: "26px",
                fontWeight: 500,
              }}
            >
              REAL ESTATE
            </text>
          </svg>
        </div>

        {/* STAGE B: High-Contrast Image-Filled DRUSHIKA + Crisp REAL ESTATE */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 sm:px-8">
          <svg
            ref={maskedSvgRef}
            viewBox="0 0 1200 320"
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="w-[94vw] max-w-[1200px] will-change-transform"
          >
            <defs>
              <mask id="drushika-hero-text-mask">
                <rect width="1200" height="320" fill="black" />
                <text
                  x="600"
                  y="176"
                  textAnchor="middle"
                  fill="white"
                  letterSpacing="22"
                  style={{
                    fontFamily: "var(--font-serif), Georgia, serif",
                    fontSize: "164px",
                    fontWeight: 600,
                  }}
                >
                  DRUSHIKA
                </text>
              </mask>
            </defs>
            <image
              href="/images/drushika-hero-entrance.webp"
              x="0"
              y="-240"
              width="1200"
              height="675"
              preserveAspectRatio="xMidYMid slice"
              mask="url(#drushika-hero-text-mask)"
            />
            <text
              x="600"
              y="176"
              textAnchor="middle"
              fill="rgba(244, 240, 229, 0.14)"
              stroke="#B68B68"
              strokeWidth="1.25"
              letterSpacing="22"
              style={{
                fontFamily: "var(--font-serif), Georgia, serif",
                fontSize: "164px",
                fontWeight: 600,
              }}
            >
              DRUSHIKA
            </text>
            <text
              x="600"
              y="236"
              textAnchor="middle"
              fill="#F4F0E5"
              letterSpacing="18"
              style={{
                fontFamily: "var(--font-sans), system-ui, sans-serif",
                fontSize: "26px",
                fontWeight: 500,
              }}
            >
              REAL ESTATE
            </text>
          </svg>
        </div>

        {/* STAGE C: Subtle Warm Ivory Mist & Veil */}
        <div
          ref={cloudLeftRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute -bottom-24 -left-24 z-30 h-[55vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(244,240,229,0.75),rgba(244,240,229,0.28),transparent)] blur-2xl will-change-transform"
        />
        <div
          ref={cloudRightRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute -bottom-20 -right-24 z-30 h-[58vh] w-[72vw] rounded-full bg-[radial-gradient(closest-side,rgba(244,240,229,0.75),rgba(244,240,229,0.28),transparent)] blur-2xl will-change-transform"
        />
        <div
          ref={cloudVeilRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-b from-transparent via-[#F4F0E5]/25 to-[#ECE6D8]/80"
        />
      </section>
    </div>
  );
}
