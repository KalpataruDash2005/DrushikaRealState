"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Flower2, Landmark, Route, Trees } from "lucide-react";
import { PROJECT_VIDEO_MAP } from "@/data/project-videos";
import { NativeVideoStage } from "./NativeVideoStage";
import { clamp } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function EntranceHero() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const heroCopyRef = useRef<HTMLDivElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);
  const bgScrimRef = useRef<HTMLDivElement | null>(null);
  const skyBackdropRef = useRef<HTMLDivElement | null>(null);
  const outlineSvgRef = useRef<HTMLDivElement | null>(null);
  const maskedSvgRef = useRef<HTMLDivElement | null>(null);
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
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (min-height: 600px) and (min-aspect-ratio: 11/10)",
        () => {
          // Initial entrance animation for Desktop Hero Copy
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

          // Coordinated First-Scroll Cinematic Brand Reveal (Desktop only: Hero -> Outline -> Image-Filled -> Clouds)
          let isHeroCovered = false;
          ScrollTrigger.create({
            trigger: wrapper,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              const covered = p >= 0.96;
              if (covered !== isHeroCovered) {
                isHeroCovered = covered;
                wrapper.dataset.stackCovered = covered ? "true" : "false";
                window.dispatchEvent(new Event("drushika:stack-change"));
              }

              // 1. Hero copy exits cleanly (0.05 -> 0.23)
              const heroOut = clamp((p - 0.05) / 0.18, 0, 1);
              if (heroCopyRef.current) {
                heroCopyRef.current.style.opacity = (1 - heroOut).toFixed(3);
                heroCopyRef.current.style.transform = `translate3d(0, ${(-heroOut * 28).toFixed(1)}px, 0)`;
                heroCopyRef.current.style.pointerEvents =
                  heroOut > 0.5 ? "none" : "auto";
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
                bgScrimRef.current.style.opacity = clamp(
                  outlineIn * 1.15,
                  0,
                  1
                ).toFixed(3);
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
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative z-10 h-auto w-full [@media(min-width:1024px)_and_(min-height:600px)_and_(min-aspect-ratio:11/10)]:h-[235vh] motion-reduce:h-auto"
    >
      <section
        id="hero"
        aria-label="Drushika Real Estate grand entrance"
        className="relative min-h-[100svh] w-full overflow-hidden bg-[#242718] [@media(min-width:1024px)_and_(min-height:600px)_and_(min-aspect-ratio:11/10)]:sticky [@media(min-width:1024px)_and_(min-height:600px)_and_(min-aspect-ratio:11/10)]:top-0 [@media(min-width:1024px)_and_(min-height:600px)_and_(min-aspect-ratio:11/10)]:h-[100svh]"
      >
        {/* DESKTOP (1024px+ wide landscape): Exact 16:9 Template Composition with Video Behind Foreground Pillar */}
        <div className="pointer-events-none absolute inset-0 hidden [@media(min-width:1024px)_and_(min-height:600px)_and_(min-aspect-ratio:11/10)]:block">
          <div className="relative left-1/2 top-1/2 h-[max(100vh,56.14vw)] w-[max(100vw,178.11vh)] -translate-x-1/2 -translate-y-1/2">
            {/* Layer 1 (z-[5]): Authentic Dahira Residency video masked by foreground sandstone arch */}
            <div className="absolute left-[37.6%] right-[9.6%] top-[12.6%] bottom-[18.0%] z-[5] transform-gpu overflow-hidden bg-[#232614]">
              <NativeVideoStage
                video={PROJECT_VIDEO_MAP["dahira-residency"]}
                startOffsetSec={21}
                objectPosition="35% center"
                ariaLabel="Dahira Residency architectural walkthrough inside sandstone arch"
                isPriority={true}
              />
            </div>

            {/* Layer 2 (z-10): 3840x2156 UHD Foreground Cutout (pillar, arch border, leaves & floor IN FRONT OF video) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-arch-foreground.webp"
              alt="Drushika Real Estate architectural sandstone arch, carved pillar and olive wall"
              fetchPriority="high"
              decoding="async"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full transform-gpu object-fill"
            />
          </div>
        </div>

        {/* RESPONSIVE (< 1024px, portrait tablets, foldables, and short landscape): Preserves Arch, Olive & Sandstone Theme */}
        <div className="fold-safe-container relative z-20 mx-auto flex min-h-[100svh] w-full max-w-[1200px] flex-col justify-between px-4 pt-[max(4.5rem,calc(env(safe-area-inset-top)+4.25rem))] pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-24 sm:pb-6 [@media(min-width:1024px)_and_(min-height:600px)_and_(min-aspect-ratio:11/10)]:hidden">
          {/* Subtle architectural entrance backdrop texture for mobile/tablet */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-arch-foreground.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-20 mix-blend-luminosity"
          />

          <div className="my-auto grid w-full items-center gap-4 py-2 [@media(min-width:680px)]:grid-cols-12 [@media(min-width:680px)]:gap-8">
            <div className="space-y-2.5 sm:space-y-3.5 [@media(min-width:680px)]:col-span-6">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D1B89F] sm:text-[11px]">
                PLOTTED COMMUNITIES BY DRUSHIKA
              </p>
              <h1 className="font-serif text-[clamp(1.9rem,7.8vw,3.35rem)] font-normal leading-[1.02] tracking-[-0.015em] text-[#F6EDE2] [@media(max-height:480px)]:text-[clamp(1.6rem,4vw,2.25rem)]">
                Land, Elevated by Vision.
              </h1>
              <p className="max-w-sm font-sans text-xs leading-[1.6] text-[#F6EDE2]/85 sm:text-sm">
                Thoughtfully planned plotted communities across Indore&apos;s most
                promising locations.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1 sm:gap-4 sm:pt-2">
                <Link
                  href="/projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#D1B89F] px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F2F2F] transition-colors hover:bg-[#F6EDE2]"
                >
                  <span>Explore Our Projects</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center border-b border-[#D1B89F]/60 pb-0.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F6EDE2] transition-colors hover:text-[#D1B89F]"
                >
                  Discover Drushika
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-center [@media(min-width:680px)]:col-span-6">
              <div className="relative aspect-[16/10] w-full max-w-[440px] overflow-hidden rounded-t-[999px] rounded-b-[12px] border-2 border-[#E8D5B5]/70 bg-[#232614] shadow-[0_14px_40px_rgba(0,0,0,0.35)] [@media(max-height:480px)]:max-h-[58svh] [@media(max-height:480px)]:max-w-[300px] [@media(min-width:680px)_and_(min-height:600px)]:aspect-[4/4.4] [@media(min-width:680px)_and_(min-height:600px)]:max-h-[56svh]">
                <NativeVideoStage
                  video={PROJECT_VIDEO_MAP["dahira-residency"]}
                  startOffsetSec={21}
                  ariaLabel="Dahira Residency architectural walkthrough"
                  isPriority={true}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#D1B89F]/25 pt-3 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#F6EDE2]/90 sm:grid-cols-4 sm:gap-4 [@media(max-height:480px)]:hidden">
            <div className="flex items-center gap-2">
              <Landmark className="h-3.5 w-3.5 shrink-0 text-[#D1B89F]" />
              <span>Gated Communities</span>
            </div>
            <div className="flex items-center gap-2">
              <Trees className="h-3.5 w-3.5 shrink-0 text-[#D1B89F]" />
              <span>Lush Landscapes</span>
            </div>
            <div className="flex items-center gap-2">
              <Flower2 className="h-3.5 w-3.5 shrink-0 text-[#D1B89F]" />
              <span>Lifestyle Amenities</span>
            </div>
            <div className="flex items-center gap-2">
              <Route className="h-3.5 w-3.5 shrink-0 text-[#D1B89F]" />
              <span>Prime Connectivity</span>
            </div>
          </div>
        </div>

        {/* DESKTOP (1024px+ wide landscape) LEFT EDITORIAL CONTENT + BOTTOM 4-FEATURE STRIP */}
        <div
          ref={heroCopyRef}
          className="relative z-20 hidden h-full w-full [@media(min-width:1024px)_and_(min-height:600px)_and_(min-aspect-ratio:11/10)]:block"
        >
          {/* Left Content Area: ~7% from left, max-w ~26-29% (safe from Mate XT left hinge at 33.3%) */}
          <div className="absolute left-[7%] top-[20%] max-w-[min(27vw,420px)]">
            <p
              ref={eyebrowRef}
              className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D1B89F]"
            >
              PLOTTED COMMUNITIES BY DRUSHIKA
            </p>

            <h1
              ref={headingRef}
              className="mt-4 font-serif text-[clamp(2.68rem,3.95vw,4.9rem)] font-normal leading-[0.98] tracking-[-0.015em] text-[#F6EDE2]"
            >
              Land,
              <br />
              Elevated
              <br />
              by Vision.
            </h1>

            <p
              ref={descRef}
              className="mt-5 max-w-sm font-sans text-xs leading-[1.68] text-[#F6EDE2]/85 lg:text-sm"
            >
              Thoughtfully planned plotted communities across Indore&apos;s most
              promising locations.
            </p>

            <div
              ref={actionsRef}
              className="mt-7 flex flex-wrap items-center gap-4 lg:gap-5"
            >
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F6EDE2] px-6 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2F2F2F] transition-all duration-300 hover:bg-[#D1B89F]"
              >
                <span>Explore Our Projects</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/about"
                className="border-b border-[#D1B89F]/65 pb-1 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F6EDE2] transition-colors hover:border-[#F6EDE2] hover:text-[#D1B89F]"
              >
                Discover Drushika
              </Link>
            </div>
          </div>

          {/* Bottom Feature Strip aligned over the floor's 3 existing vertical separators */}
          <div
            ref={scrollHintRef}
            className="absolute inset-x-[10%] bottom-[4.2%] grid grid-cols-4 items-center gap-4"
          >
            <div className="flex items-center justify-center gap-2.5 text-[#F6EDE2] [text-shadow:0_1px_2px_rgba(20,22,12,0.75)]">
              <Landmark className="h-4 w-4 shrink-0 text-[#E8D5B5]" strokeWidth={1.5} />
              <span className="font-sans text-[10.5px] font-medium uppercase tracking-[0.18em] lg:text-[11px]">
                Gated Communities
              </span>
            </div>
            <div className="flex items-center justify-center gap-2.5 text-[#F6EDE2] [text-shadow:0_1px_2px_rgba(20,22,12,0.75)]">
              <Trees className="h-4 w-4 shrink-0 text-[#E8D5B5]" strokeWidth={1.5} />
              <span className="font-sans text-[10.5px] font-medium uppercase tracking-[0.18em] lg:text-[11px]">
                Lush Landscapes
              </span>
            </div>
            <div className="flex items-center justify-center gap-2.5 text-[#F6EDE2] [text-shadow:0_1px_2px_rgba(20,22,12,0.75)]">
              <Flower2 className="h-4 w-4 shrink-0 text-[#E8D5B5]" strokeWidth={1.5} />
              <span className="font-sans text-[10.5px] font-medium uppercase tracking-[0.18em] lg:text-[11px]">
                Lifestyle Amenities
              </span>
            </div>
            <div className="flex items-center justify-center gap-2.5 text-[#F6EDE2] [text-shadow:0_1px_2px_rgba(20,22,12,0.75)]">
              <Route className="h-4 w-4 shrink-0 text-[#E8D5B5]" strokeWidth={1.5} />
              <span className="font-sans text-[10.5px] font-medium uppercase tracking-[0.18em] lg:text-[11px]">
                Prime Connectivity
              </span>
            </div>
          </div>
        </div>

        {/* Base Architectural Entrance Image for Desktop Stage A / Stage B Scroll Reveal */}
        <div
          ref={bgScrimRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-[5] hidden [@media(min-width:1024px)_and_(min-height:600px)_and_(min-aspect-ratio:11/10)]:block"
        >
          <Image
            src="/images/drushika-hero-entrance.webp"
            alt="Drushika Real Estate golden-hour architectural entrance gate with natural landscaping and carved Om feature"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover object-[58%_bottom] lg:object-center"
          />
          <div className="absolute inset-0 bg-[#2F2F2F]/45" />
        </div>

        {/* Stage B Warm Cacao Architectural Backdrop with Layered Organic Cut-Outs & Depth (Desktop only) */}
        <div
          ref={skyBackdropRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-10 hidden overflow-hidden bg-gradient-to-b from-[#6B4F3E] via-[#594133] to-[#4A3529] [@media(min-width:1024px)_and_(min-height:600px)_and_(min-aspect-ratio:11/10)]:block"
        >
          {/* Subtle architectural entrance image bleeding through softly */}
          <Image
            src="/images/drushika-hero-entrance.webp"
            alt=""
            fill
            quality={80}
            sizes="100vw"
            className="object-cover opacity-18 mix-blend-soft-light"
          />

          {/* Large curved architectural arch silhouette on the left */}
          <div className="absolute -left-24 top-1/2 h-[78vh] w-[46vw] -translate-y-1/2 rounded-t-[999px] border border-[#D1B89F]/25 bg-[#D1B89F]/[0.06]" />

          {/* Soft domed architectural outline framing the center wordmark */}
          <div className="absolute left-1/2 top-1/2 h-[66vh] w-[62vw] max-w-[920px] -translate-x-1/2 -translate-y-1/2 rounded-t-[999px] rounded-b-[48px] border border-[#F6EDE2]/18" />

          {/* Asymmetrical curved cut-out on the right revealing warm sand depth */}
          <div className="absolute -right-20 -bottom-24 h-[72vh] w-[44vw] rounded-tl-[320px] border-t border-l border-[#D1B89F]/25 bg-[#F6EDE2]/[0.05]" />
        </div>

        {/* STAGE A: Thin Outlined DRUSHIKA / REAL ESTATE (Desktop only) */}
        <div className="pointer-events-none absolute inset-0 z-20 hidden items-center justify-center px-4 sm:px-8 [@media(min-width:1024px)_and_(min-height:600px)_and_(min-aspect-ratio:11/10)]:flex">
          <div
            ref={outlineSvgRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center will-change-transform"
          >
            <span className="font-serif text-[clamp(2.15rem,11vw,9.75rem)] font-medium uppercase leading-none tracking-[0.16em] text-transparent [-webkit-text-stroke:1.35px_#F6EDE2] pl-[0.16em]">
              DRUSHIKA
            </span>
            <span className="mt-4 font-sans text-[clamp(0.7rem,1.45vw,1.15rem)] font-medium uppercase leading-none tracking-[0.55em] text-transparent [-webkit-text-stroke:0.75px_#F6EDE2] pl-[0.55em]">
              REAL ESTATE
            </span>
          </div>
        </div>

        {/* STAGE B: High-Contrast Image-Filled DRUSHIKA + Crisp REAL ESTATE (Desktop only) */}
        <div className="pointer-events-none absolute inset-0 z-20 hidden items-center justify-center px-4 sm:px-8 [@media(min-width:1024px)_and_(min-height:600px)_and_(min-aspect-ratio:11/10)]:flex">
          <div
            ref={maskedSvgRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center will-change-transform"
          >
            <span
              className="bg-cover bg-center bg-clip-text font-serif text-[clamp(2.15rem,11vw,9.75rem)] font-semibold uppercase leading-none tracking-[0.16em] text-transparent [-webkit-text-stroke:1.25px_#D1B89F] pl-[0.16em]"
              style={{
                backgroundImage: "url('/images/drushika-hero-entrance.webp')",
              }}
            >
              DRUSHIKA
            </span>
            <span className="mt-4 font-sans text-[clamp(0.7rem,1.45vw,1.15rem)] font-medium uppercase leading-none tracking-[0.55em] text-[#F6EDE2] pl-[0.55em]">
              REAL ESTATE
            </span>
          </div>
        </div>

        {/* STAGE C: Subtle Cream Mist & Veil (Desktop only) */}
        <div
          ref={cloudLeftRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute -bottom-24 -left-24 z-30 hidden h-[55vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(246,237,226,0.78),rgba(246,237,226,0.28),transparent)] blur-2xl will-change-transform [@media(min-width:1024px)_and_(min-height:600px)_and_(min-aspect-ratio:11/10)]:block"
        />
        <div
          ref={cloudRightRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute -bottom-20 -right-24 z-30 hidden h-[58vh] w-[72vw] rounded-full bg-[radial-gradient(closest-side,rgba(246,237,226,0.78),rgba(246,237,226,0.28),transparent)] blur-2xl will-change-transform [@media(min-width:1024px)_and_(min-height:600px)_and_(min-aspect-ratio:11/10)]:block"
        />
        <div
          ref={cloudVeilRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-30 hidden bg-gradient-to-b from-transparent via-[#F6EDE2]/25 to-[#F6EDE2]/85 [@media(min-width:1024px)_and_(min-height:600px)_and_(min-aspect-ratio:11/10)]:block"
        />
      </section>
    </div>
  );
}
