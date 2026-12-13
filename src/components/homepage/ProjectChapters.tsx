"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ALL_PROJECTS } from "@/data/projects";
import { CHAPTER_MANIFESTS } from "@/data/chapters-manifest";
import { ChapterCanvasStage } from "./ChapterCanvasStage";
import { clamp } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ProjectChaptersProps {
  onActiveChapterChange?: (chapterIdx: number) => void;
  activeChapterProgressRef?: React.MutableRefObject<number>;
}

function getSceneIndexForProgress(
  progress: number,
  totalKeyframes: number,
  scenes: { startFrame: number; endFrame: number }[],
  totalConfigFrames: number
): number {
  if (scenes.length === 0) return 0;
  const approxConfigFrame = Math.round(
    clamp(progress, 0, 1) * Math.max(totalConfigFrames - 1, 1)
  );
  const found = scenes.findIndex(
    (s) => approxConfigFrame >= s.startFrame && approxConfigFrame <= s.endFrame
  );
  if (found !== -1) return found;
  return clamp(
    Math.floor(progress * scenes.length),
    0,
    Math.max(scenes.length - 1, 0)
  );
}

export function ProjectChapters({
  onActiveChapterChange,
  activeChapterProgressRef,
}: ProjectChaptersProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  // Per-chapter progress refs (never trigger React re-renders on scroll ticks)
  const progressRefs = useRef<number[]>([0, 0, 0, 0, 0]);
  const ch01Progress = useRef(0);
  const ch02Progress = useRef(0);
  const ch03Progress = useRef(0);
  const ch04Progress = useRef(0);
  const ch05Progress = useRef(0);

  // DOM refs for direct GPU-accelerated transforms without React re-renders
  const ch01CanvasWrapRef = useRef<HTMLDivElement | null>(null);
  const ch02FrameRef = useRef<HTMLDivElement | null>(null);
  const ch02ThumbRef = useRef<HTMLDivElement | null>(null);
  const ch03BgRef = useRef<HTMLDivElement | null>(null);
  const ch03TitleMaskRef = useRef<HTMLSpanElement | null>(null);
  const ch03TaglineRef = useRef<HTMLParagraphElement | null>(null);
  const ch03TextRef = useRef<HTMLDivElement | null>(null);
  const ch03PlateRef = useRef<HTMLDivElement | null>(null);
  const ch03ProgressBarRef = useRef<HTMLDivElement | null>(null);
  const bridgeSectionRef = useRef<HTMLElement | null>(null);
  const bridgeLeftRef = useRef<HTMLDivElement | null>(null);
  const bridgeMask1Ref = useRef<HTMLSpanElement | null>(null);
  const bridgeMask2Ref = useRef<HTMLSpanElement | null>(null);
  const bridgeRightRef = useRef<HTMLDivElement | null>(null);
  const bridgeIdRef = useRef<HTMLParagraphElement | null>(null);
  const ch04PanRef = useRef<HTMLDivElement | null>(null);
  const ch04TitleRef = useRef<HTMLDivElement | null>(null);
  const ch04SceneRef = useRef<HTMLDivElement | null>(null);
  const ch04ProgressBarRef = useRef<HTMLDivElement | null>(null);
  const pdBridgeRef = useRef<HTMLElement | null>(null);
  const pdBridgeEyebrowRef = useRef<HTMLDivElement | null>(null);
  const pdBridgeMask1Ref = useRef<HTMLSpanElement | null>(null);
  const pdBridgeMask2Ref = useRef<HTMLSpanElement | null>(null);
  const pdBridgeCopyRef = useRef<HTMLDivElement | null>(null);
  const ch05ScaleRef = useRef<HTMLDivElement | null>(null);

  // Discrete scene indices (update React only when crossing a scene boundary)
  const [sceneIndices, setSceneIndices] = useState<number[]>([0, 0, 0, 0, 0]);
  const sceneIndicesRef = useRef<number[]>([0, 0, 0, 0, 0]);
  const lastHudChapterRef = useRef<number>(-1);

  const reportHud = useCallback(
    (chIdx: number, p: number) => {
      if (activeChapterProgressRef) {
        activeChapterProgressRef.current = chIdx >= 0 ? p : 0;
      }
      if (chIdx !== lastHudChapterRef.current) {
        lastHudChapterRef.current = chIdx;
        onActiveChapterChange?.(chIdx);
      }
    },
    [onActiveChapterChange, activeChapterProgressRef]
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const chapters = ALL_PROJECTS.map((proj, idx) => ({
        proj,
        idx,
        id: `#chapter-${String(idx + 1).padStart(2, "0")}`,
        manifest: CHAPTER_MANIFESTS[proj.slug],
        progressRef: [
          ch01Progress,
          ch02Progress,
          ch03Progress,
          ch04Progress,
          ch05Progress,
        ][idx],
      }));

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const { isDesktop } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
          };

          const scrollDistances = isDesktop
            ? ["+=260%", "+=240%", "+=230%", "+=220%", "+=210%"]
            : ["+=140%", "+=130%", "+=125%", "+=120%", "+=115%"];

          chapters.forEach(({ proj, idx, id, manifest, progressRef }, i) => {
            const sectionEl = root.querySelector(id) as HTMLElement | null;
            const pinEl = sectionEl?.querySelector(
              "[data-pin-stage]"
            ) as HTMLElement | null;
            if (!sectionEl || !pinEl) return;

            ScrollTrigger.create({
              trigger: sectionEl,
              start: "top top",
              end: scrollDistances[i],
              pin: pinEl,
              pinSpacing: true,
              scrub: reducedMotion ? false : 0.35,
              anticipatePin: 1,
              onEnter: () => reportHud(idx, progressRef.current),
              onEnterBack: () => reportHud(idx, progressRef.current),
              onLeave: () => {
                if (idx === ALL_PROJECTS.length - 1) {
                  reportHud(-1, 0);
                }
              },
              onLeaveBack: () => {
                if (idx === 0) {
                  reportHud(-1, 0);
                }
              },
              onUpdate: (self) => {
                const p = self.progress;
                progressRef.current = p;
                progressRefs.current[idx] = p;
                reportHud(idx, p);

                const nextScene = getSceneIndexForProgress(
                  p,
                  manifest.keyframes.length,
                  proj.scenes,
                  proj.totalFrames
                );
                if (nextScene !== sceneIndicesRef.current[idx]) {
                  sceneIndicesRef.current[idx] = nextScene;
                  setSceneIndices([...sceneIndicesRef.current]);
                }

                if (reducedMotion) return;

                // Distinct per-chapter GPU-friendly visual choreography
                if (idx === 0 && ch01CanvasWrapRef.current) {
                  const scale = 1 + p * 0.045;
                  ch01CanvasWrapRef.current.style.transform = `translate3d(0,0,0) scale(${scale.toFixed(4)})`;
                } else if (idx === 1 && ch02FrameRef.current) {
                  // Chapter 02: Full-bleed contracts into a rounded architectural frame (0.1 -> 0.55)
                  const contract = clamp((p - 0.08) / 0.42, 0, 1);
                  const scale = 1 - contract * 0.14;
                  const radius = Math.round(contract * 26);
                  ch02FrameRef.current.style.transform = `translate3d(0,0,0) scale(${scale.toFixed(4)})`;
                  ch02FrameRef.current.style.borderRadius = `${radius}px`;
                  if (ch02ThumbRef.current) {
                    const thumbOpacity = clamp((p - 0.18) / 0.15, 0, 1);
                    const thumbY = (1 - thumbOpacity) * 24;
                    ch02ThumbRef.current.style.opacity = thumbOpacity.toFixed(3);
                    ch02ThumbRef.current.style.transform = `translate3d(0, ${thumbY.toFixed(1)}px, 0)`;
                  }
                } else if (idx === 2) {
                  // Chapter 03 (Vrindavan): Subtle background parallax + independent text & plate depth + deliberate exit
                  if (ch03BgRef.current) {
                    const bgScale = 1.0 + p * 0.045;
                    const bgY = (0.5 - p) * (isDesktop ? 24 : 10);
                    const exitOpacity = p > 0.86 ? 1 - ((p - 0.86) / 0.14) * 0.22 : 1;
                    ch03BgRef.current.style.transform = `translate3d(0, ${bgY.toFixed(1)}px, 0) scale(${bgScale.toFixed(4)})`;
                    ch03BgRef.current.style.opacity = exitOpacity.toFixed(3);
                  }
                  if (ch03TextRef.current) {
                    const textY = (0.5 - p) * (isDesktop ? -26 : -10);
                    ch03TextRef.current.style.transform = `translate3d(0, ${textY.toFixed(1)}px, 0)`;
                  }
                  if (ch03PlateRef.current) {
                    const yOffset = (0.5 - p) * (isDesktop ? 64 : 24);
                    ch03PlateRef.current.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0)`;
                  }
                  if (ch03ProgressBarRef.current) {
                    ch03ProgressBarRef.current.style.width = `${Math.round(p * 100)}%`;
                  }
                } else if (idx === 3) {
                  // Chapter 04 (Premium): Controlled lateral pan + subtle opposing horizontal text movement
                  if (ch04PanRef.current) {
                    const xPct = (p - 0.5) * -3.2;
                    ch04PanRef.current.style.transform = `translate3d(${xPct.toFixed(2)}%, 0, 0) scale(1.05)`;
                  }
                  if (ch04TitleRef.current && isDesktop) {
                    const titleX = (p - 0.5) * 28;
                    ch04TitleRef.current.style.transform = `translate3d(${titleX.toFixed(1)}px, 0, 0)`;
                  }
                  if (ch04SceneRef.current && isDesktop) {
                    const sceneX = (0.5 - p) * 24;
                    ch04SceneRef.current.style.transform = `translate3d(${sceneX.toFixed(1)}px, 0, 0)`;
                  }
                  if (ch04ProgressBarRef.current) {
                    ch04ProgressBarRef.current.style.width = `${Math.round(p * 100)}%`;
                  }
                } else if (idx === 4 && ch05ScaleRef.current) {
                  // Chapter 05: Ground-to-aerial gentle pull-back reveal
                  const scale = 1.06 - p * 0.06;
                  ch05ScaleRef.current.style.transform = `translate3d(0,0,0) scale(${scale.toFixed(4)})`;
                }
              },
            });
          });
          // Chapter 03 (Vrindavan) masked title + staggered tagline reveal
          if (!reducedMotion && ch03TitleMaskRef.current && ch03TaglineRef.current) {
            const ch03El = root.querySelector("#chapter-03");
            if (ch03El) {
              gsap.fromTo(
                ch03TitleMaskRef.current,
                { yPercent: 105, opacity: 0 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: 0.9,
                  ease: "power3.out",
                  scrollTrigger: {
                    trigger: ch03El,
                    start: "top 75%",
                    toggleActions: "play none none reverse",
                  },
                }
              );
              gsap.fromTo(
                ch03TaglineRef.current,
                { y: 18, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.75,
                  delay: 0.14,
                  ease: "power3.out",
                  scrollTrigger: {
                    trigger: ch03El,
                    start: "top 75%",
                    toggleActions: "play none none reverse",
                  },
                }
              );
            }
          }

          // Spacious Warm-Ivory Editorial Transition between Vrindavan & Premium (Continuous Scrub)
          if (!reducedMotion && bridgeSectionRef.current) {
            const bridgeEl = bridgeSectionRef.current;
            const bridgeTl = gsap.timeline({
              scrollTrigger: {
                trigger: bridgeEl,
                start: "top 88%",
                end: "bottom 28%",
                scrub: 0.45,
              },
            });

            if (bridgeLeftRef.current) {
              bridgeTl.fromTo(
                bridgeLeftRef.current,
                { x: isDesktop ? -64 : -22, opacity: 0.15 },
                { x: 0, opacity: 1, duration: 0.4, ease: "none" },
                0
              );
            }
            if (bridgeMask1Ref.current) {
              bridgeTl.fromTo(
                bridgeMask1Ref.current,
                {
                  x: isDesktop ? -72 : -24,
                  clipPath: "inset(0 22% 0 0)",
                  opacity: 0.2,
                },
                {
                  x: 0,
                  clipPath: "inset(0 0% 0 0)",
                  opacity: 1,
                  duration: 0.55,
                  ease: "none",
                },
                0.08
              );
            }
            if (bridgeMask2Ref.current) {
              bridgeTl.fromTo(
                bridgeMask2Ref.current,
                { x: isDesktop ? 72 : 24, opacity: 0.15 },
                { x: 0, opacity: 1, duration: 0.55, ease: "none" },
                0.18
              );
            }
            if (bridgeRightRef.current) {
              bridgeTl.fromTo(
                bridgeRightRef.current,
                { x: isDesktop ? -56 : -18, opacity: 0.1 },
                { x: 0, opacity: 1, duration: 0.5, ease: "none" },
                0.32
              );
            }
            if (bridgeIdRef.current) {
              bridgeTl.fromTo(
                bridgeIdRef.current,
                { y: 18, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.4, ease: "none" },
                0.52
              );
            }
          }

          // Spacious Editorial Transition between Drushika Premium & Dahira Residency
          if (!reducedMotion && pdBridgeRef.current) {
            const pdEl = pdBridgeRef.current;
            const pdTl = gsap.timeline({
              scrollTrigger: {
                trigger: pdEl,
                start: "top 82%",
                end: "center 45%",
                scrub: 0.45,
              },
            });

            if (pdBridgeEyebrowRef.current) {
              pdTl.fromTo(
                pdBridgeEyebrowRef.current,
                { x: isDesktop ? 56 : 20, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
                0
              );
            }
            if (pdBridgeMask1Ref.current) {
              pdTl.fromTo(
                pdBridgeMask1Ref.current,
                { yPercent: 105, opacity: 0 },
                { yPercent: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
                0.1
              );
            }
            if (pdBridgeMask2Ref.current) {
              pdTl.fromTo(
                pdBridgeMask2Ref.current,
                { yPercent: 105, opacity: 0 },
                { yPercent: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
                0.2
              );
            }
            if (pdBridgeCopyRef.current) {
              pdTl.fromTo(
                pdBridgeCopyRef.current,
                { x: isDesktop ? -56 : -20, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
                0.25
              );
            }
          }
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [reportHud]);

  const p1 = ALL_PROJECTS[0];
  const p2 = ALL_PROJECTS[1];
  const p3 = ALL_PROJECTS[2];
  const p4 = ALL_PROJECTS[3];
  const p5 = ALL_PROJECTS[4];

  const m1 = CHAPTER_MANIFESTS[p1.slug];
  const m2 = CHAPTER_MANIFESTS[p2.slug];
  const m3 = CHAPTER_MANIFESTS[p3.slug];
  const m4 = CHAPTER_MANIFESTS[p4.slug];
  const m5 = CHAPTER_MANIFESTS[p5.slug];

  const s1 = p1.scenes[sceneIndices[0]] ?? p1.scenes[0];
  const s2 = p2.scenes[sceneIndices[1]] ?? p2.scenes[0];
  const s3 = p3.scenes[sceneIndices[2]] ?? p3.scenes[0];
  const s4 = p4.scenes[sceneIndices[3]] ?? p4.scenes[0];
  const s5 = p5.scenes[sceneIndices[4]] ?? p5.scenes[0];

  // Next preview thumbnail for Chapter 02 corner card
  const ch02NextKfIdx = clamp(
    Math.floor(((sceneIndices[1] + 1) / Math.max(p2.scenes.length, 1)) * m2.keyframes.length),
    0,
    m2.keyframes.length - 1
  );
  const ch02ThumbSrc = m2.keyframes[ch02NextKfIdx]?.src ?? m2.keyframes[0]?.src;

  // Secondary layered plate image for Chapter 03
  const ch03PlateIdx = clamp(
    Math.floor(((sceneIndices[2] + 0.5) / Math.max(p3.scenes.length, 1)) * m3.keyframes.length),
    0,
    m3.keyframes.length - 1
  );
  const ch03PlateSrc = m3.keyframes[ch03PlateIdx]?.src ?? m3.keyframes[0]?.src;

  return (
    <div ref={rootRef} className="relative z-20">
      {/* =====================================================================
          CHAPTER 01 — DRUSHIKA IMPERIAL (Full-Screen Pinned Canvas + Drift)
         ===================================================================== */}
      <section
        id="chapter-01"
        aria-label="Chapter 01: Drushika Imperial"
        className="relative bg-[#25211B]"
      >
        <div
          data-pin-stage
          className="relative h-[100svh] w-full overflow-hidden bg-[#25211B]"
        >
          <div
            ref={ch01CanvasWrapRef}
            className="absolute inset-0 h-full w-full will-change-transform"
          >
            <ChapterCanvasStage
              keyframes={m1.keyframes}
              progressRef={ch01Progress}
              ariaLabel="Drushika Imperial architectural walkthrough"
              bgColor="#25211B"
            />
          </div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1914]/70 via-transparent to-[#1D1914]/35" />

          {/* Top-Left Chapter Identity */}
          <div className="pointer-events-none absolute left-5 top-20 z-10 max-w-xl sm:left-10 sm:top-24">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.26em] text-[#E8C58A]">
              Chapter 01 · {p1.location}
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2.2rem,4.5vw,4rem)] font-medium leading-[0.98] text-[#FFFBF4] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
              {p1.officialTitle}
            </h2>
          </div>

          {/* Bottom-Left Editorial Scene Reveal */}
          <div className="pointer-events-none absolute bottom-8 left-5 right-5 z-10 flex flex-col justify-between gap-4 sm:bottom-12 sm:left-10 sm:right-10 sm:flex-row sm:items-end">
            <div className="max-w-lg rounded-2xl border border-[#D8C4A5]/35 bg-[#25211B]/78 px-5 py-4 text-[#F8F5EC] backdrop-blur-md sm:px-6 sm:py-5">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E8C58A]">
                {s1.eyebrow}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#FFFBF4] sm:text-3xl">
                {s1.title}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#F8F5EC]/85">
                {s1.description}
              </p>
            </div>

            <Link
              href={`/projects/${p1.slug}`}
              className="pointer-events-auto inline-flex w-fit items-center gap-2 rounded-full border border-[#E8C58A]/70 bg-[#25211B]/70 px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#F3D69F] backdrop-blur-sm transition-colors hover:bg-[#E8C58A] hover:text-[#25211B]"
            >
              <span>Full Walkthrough</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial Bridge 01 -> 02 (Warm Ivory) */}
      <div className="bg-[#F8F5EC] px-5 py-16 text-[#34352F] sm:px-10 sm:py-24">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-6 border-y border-[#D8C4A5]/70 py-10 md:flex-row md:items-center">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-[#657451]">
              Next Township · Chapter 02
            </p>
            <p className="mt-2 font-serif text-3xl text-[#34352F] sm:text-4xl">
              From Super Corridor to Sanwer Road heritage.
            </p>
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed text-[#34352F]/75">
            {p2.overview}
          </p>
        </div>
      </div>

      {/* =====================================================================
          CHAPTER 02 — DRUSHIKA AYODHYAPURAM (Full-Bleed Contraction + Corner Card)
         ===================================================================== */}
      <section
        id="chapter-02"
        aria-label="Chapter 02: Drushika Ayodhyapuram"
        className="relative bg-[#EDE6D6]"
      >
        <div
          data-pin-stage
          className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[#EDE6D6]"
        >
          {/* Contracting Architectural Canvas Frame */}
          <div
            ref={ch02FrameRef}
            className="relative h-full w-full overflow-hidden bg-[#25211B] shadow-2xl will-change-transform"
          >
            <ChapterCanvasStage
              keyframes={m2.keyframes}
              progressRef={ch02Progress}
              ariaLabel="Drushika Ayodhyapuram architectural walkthrough"
              bgColor="#25211B"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1D1914]/65 via-[#1D1914]/15 to-transparent" />
          </div>

          {/* Left-Anchored Editorial Narrative (respects Ayodhyapuram top-right watermark) */}
          <div className="pointer-events-none absolute left-5 top-20 z-10 max-w-lg sm:left-12 sm:top-24">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8C4A5]/80 bg-[#F8F5EC]/92 px-3.5 py-1 text-[#34352F] backdrop-blur-sm">
              <MapPin className="h-3 w-3 text-[#657451]" />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em]">
                Chapter 02 · {p2.location}
              </span>
            </div>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.3vw,3.75rem)] font-medium leading-[0.98] text-[#FFFBF4] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
              {p2.officialTitle}
            </h2>
          </div>

          {/* Bottom-Left Active Scene Card */}
          <div className="pointer-events-none absolute bottom-8 left-5 z-10 max-w-md rounded-2xl border border-[#D8C4A5]/85 bg-[#F8F5EC]/94 px-5 py-4 text-[#34352F] shadow-lg backdrop-blur-md sm:bottom-12 sm:left-12 sm:px-6 sm:py-5">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#657451]">
              {s2.eyebrow}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-medium sm:text-3xl">
              {s2.title}
            </h3>
            <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#34352F]/80">
              {s2.description}
            </p>
          </div>

          {/* Bottom-Right Corner Preview Thumbnail (STILL / FORM #residence-02 pattern) */}
          <div
            ref={ch02ThumbRef}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute bottom-8 right-5 z-10 hidden w-56 overflow-hidden rounded-2xl border border-[#D8C4A5] bg-[#FFFFFF] p-1.5 shadow-xl sm:bottom-12 sm:right-12 md:block"
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-xl">
              {ch02ThumbSrc && (
                <Image
                  src={ch02ThumbSrc}
                  alt={`${p2.name} upcoming scene preview`}
                  fill
                  sizes="224px"
                  className="object-cover"
                />
              )}
            </div>
            <p className="px-2 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#657451]">
              0{sceneIndices[1] + 1} / 0{p2.scenes.length} · {p2.name}
            </p>
          </div>
        </div>
      </section>

      {/* Crisp White Architectural Pause Bridge (STILL / FORM .ap-transition pattern) */}
      <div className="bg-[#FFFFFF] px-5 py-20 text-[#34352F] sm:px-10 sm:py-28">
        <div className="mx-auto max-w-[1600px] text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.26em] text-[#657451]">
            Chapter 03 · Near TCS Square
          </p>
          <p className="mx-auto mt-3 max-w-2xl font-serif text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#34352F]">
            Where devotion meets plotted living.
          </p>
        </div>
      </div>

      {/* =====================================================================
          CHAPTER 03 — DRUSHIKA VRINDAVAN (Spacious Masked Narrative + Parallax)
         ===================================================================== */}
      <section
        id="chapter-03"
        aria-label="Chapter 03: Drushika Vrindavan"
        className="relative bg-[#25211B]"
      >
        <div
          data-pin-stage
          className="relative h-[100svh] w-full overflow-hidden bg-[#25211B]"
        >
          <div
            ref={ch03BgRef}
            className="absolute inset-0 h-full w-full will-change-transform"
          >
            <ChapterCanvasStage
              keyframes={m3.keyframes}
              progressRef={ch03Progress}
              ariaLabel="Drushika Vrindavan architectural walkthrough"
              bgColor="#25211B"
            />
          </div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1D1914]/78 via-[#1D1914]/35 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#1D1914]/65 to-transparent" />

          {/* Spacious Editorial Layout */}
          <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-between px-6 pb-12 pt-28 sm:px-14 sm:pb-16 sm:pt-32">
            {/* Top-Left Masked Title + Delayed Tagline */}
            <div className="max-w-2xl">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#E8C58A]">
                Chapter 03 · {p3.location}
              </p>
              <h2 className="mt-4 overflow-hidden font-serif text-[clamp(2.6rem,5.4vw,5rem)] font-medium leading-[0.96] text-[#FFFBF4] drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]">
                <span ref={ch03TitleMaskRef} className="block">
                  {p3.officialTitle}
                </span>
              </h2>
              <p
                ref={ch03TaglineRef}
                className="mt-4 font-serif text-lg italic tracking-wide text-[#F8F5EC]/85 sm:text-xl"
              >
                {p3.tagline}
              </p>
            </div>

            {/* Bottom Row: Independent Parallax Scene Narrative + Floating Plate */}
            <div className="flex items-end justify-between gap-10">
              <div
                ref={ch03TextRef}
                className="max-w-lg will-change-transform"
              >
                <div className="border-l border-[#E8C58A]/75 pl-5 sm:pl-6">
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E8C58A]">
                    {s3.eyebrow}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium leading-tight text-[#FFFBF4] sm:text-4xl">
                    {s3.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#F8F5EC]/85 sm:text-base">
                    {s3.description}
                  </p>
                </div>

                {/* Chapter-internal hairline progress indicator */}
                <div className="mt-6 flex items-center gap-4">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E8C58A]">
                    {String(sceneIndices[2] + 1).padStart(2, "0")} /{" "}
                    {String(p3.scenes.length).padStart(2, "0")}
                  </span>
                  <div className="h-[1.5px] w-32 overflow-hidden bg-[#F8F5EC]/20">
                    <div
                      ref={ch03ProgressBarRef}
                      className="h-full bg-[#E8C58A] transition-[width] duration-75"
                      style={{ width: "0%" }}
                    />
                  </div>
                </div>
              </div>

              {/* Layered Parallax Architectural Plate (Desktop) */}
              <div
                ref={ch03PlateRef}
                className="hidden w-72 overflow-hidden rounded-2xl border border-[#D8C4A5]/40 bg-[#1D1914]/82 p-2 shadow-2xl backdrop-blur-md will-change-transform lg:block xl:w-80"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                  {ch03PlateSrc && (
                    <Image
                      src={ch03PlateSrc}
                      alt={`${p3.name} layered architectural perspective`}
                      fill
                      sizes="320px"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="px-2.5 py-3">
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E8C58A]">
                    Verified Feature
                  </p>
                  <p className="mt-1 font-serif text-lg text-[#FFFBF4]">
                    {s3.title}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SPACIOUS WARM-IVORY EDITORIAL TRANSITION (Vrindavan -> Premium)
         ===================================================================== */}
      <section
        id="vrindavan-premium-transition"
        ref={bridgeSectionRef}
        aria-label="Transition from Drushika Vrindavan to Drushika Premium"
        className="relative flex min-h-[85svh] w-full items-center overflow-hidden bg-[#FAF7F0] px-6 py-28 text-[#34352F] sm:min-h-[92svh] sm:px-14 sm:py-36"
      >
        <div className="mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-16 sm:gap-24">
          {/* Left-entering eyebrow */}
          <div ref={bridgeLeftRef} className="max-w-md will-change-transform">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#657451]">
              Chapter 04 · {p4.location}
            </p>
            <p className="mt-2 font-sans text-sm tracking-wide text-[#34352F]/65">
              A shift in architectural rhythm
            </p>
          </div>

          {/* Center-left large masked editorial statement */}
          <h2 className="max-w-5xl font-serif text-[clamp(2.4rem,5.4vw,5.2rem)] font-normal leading-[1.06] tracking-tight text-[#34352F]">
            <span className="block overflow-hidden">
              <span ref={bridgeMask1Ref} className="block will-change-transform">
                From sandstone devotion
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                ref={bridgeMask2Ref}
                className="block italic text-[#657451] will-change-transform"
              >
                to contemporary plotted avenues.
              </span>
            </span>
          </h2>

          {/* Right-entering asymmetrical supporting statement + delayed project ID */}
          <div className="ml-auto max-w-lg text-left sm:text-right">
            <div ref={bridgeRightRef} className="will-change-transform">
              <p className="font-sans text-base leading-relaxed text-[#34352F]/80 sm:text-lg">
                {p4.overview}
              </p>
            </div>
            <p
              ref={bridgeIdRef}
              className="mt-5 font-sans text-xs font-semibold uppercase tracking-[0.26em] text-[#657451] will-change-transform"
            >
              {p4.officialTitle} · {p4.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 04 — DRUSHIKA PREMIUM (Distinct Asymmetrical Open-Canvas Identity)
         ===================================================================== */}
      <section
        id="chapter-04"
        aria-label="Chapter 04: Drushika Premium"
        className="relative bg-[#F3EBDD]"
      >
        <div
          data-pin-stage
          className="relative h-[100svh] w-full overflow-hidden bg-[#F3EBDD]"
        >
          <div
            ref={ch04PanRef}
            className="absolute inset-0 h-full w-full will-change-transform"
          >
            <ChapterCanvasStage
              keyframes={m4.keyframes}
              progressRef={ch04Progress}
              ariaLabel="Drushika Premium architectural walkthrough"
              bgColor="#F3EBDD"
            />
          </div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1D1914]/45 via-transparent to-[#1D1914]/75" />

          {/* Spacious Unboxed Overlay Grid (keeps top-right watermark clear) */}
          <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-between px-6 pb-12 pt-28 sm:px-14 sm:pb-16 sm:pt-32">
            {/* Upper-Left Display Title with subtle L->R horizontal drift */}
            <div
              ref={ch04TitleRef}
              className="max-w-2xl will-change-transform"
            >
              <p className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#FAE7C4]">
                Chapter 04 · {p4.location}
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.6rem,5.3vw,4.9rem)] font-medium leading-[0.96] text-[#FFFBF4] drop-shadow-[0_2px_14px_rgba(0,0,0,0.5)]">
                {p4.officialTitle}
              </h2>
              <p className="mt-4 font-sans text-xs uppercase tracking-[0.24em] text-[#F8F5EC]/80">
                {p4.tagline}
              </p>
            </div>

            {/* Bottom Asymmetrical Split: Left Amenities Hairline + Right-Aligned Free Editorial Narrative */}
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              {/* Left: Clean unboxed amenity list + hairline progress */}
              <div className="hidden max-w-sm space-y-4 md:block">
                <div className="flex flex-wrap gap-x-5 gap-y-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#F8F5EC]/85">
                  {p4.amenities.slice(0, 3).map((amenity) => (
                    <span key={amenity} className="border-b border-[#E8C58A]/45 pb-1">
                      {amenity}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#FAE7C4]">
                    {String(sceneIndices[3] + 1).padStart(2, "0")} /{" "}
                    {String(p4.scenes.length).padStart(2, "0")}
                  </span>
                  <div className="h-[1.5px] w-28 overflow-hidden bg-[#F8F5EC]/25">
                    <div
                      ref={ch04ProgressBarRef}
                      className="h-full bg-[#FAE7C4] transition-[width] duration-75"
                      style={{ width: "0%" }}
                    />
                  </div>
                </div>
              </div>

              {/* Right-Aligned Unboxed Scene Narrative with R->L drift */}
              <div
                ref={ch04SceneRef}
                className="max-w-lg text-left md:ml-auto md:text-right will-change-transform"
              >
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FAE7C4]">
                  {s4.eyebrow}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium leading-tight text-[#FFFBF4] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-4xl">
                  {s4.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#F8F5EC]/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] sm:text-base">
                  {s4.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SPACIOUS EDITORIAL TRANSITION (Drushika Premium -> Dahira Residency)
         ===================================================================== */}
      <section
        id="premium-dahira-transition"
        ref={pdBridgeRef}
        aria-label="Transition from Drushika Premium to Dahira Residency"
        className="relative flex min-h-[82svh] w-full items-center overflow-hidden bg-[#F5EFE3] px-6 py-28 text-[#34352F] sm:min-h-[88svh] sm:px-14 sm:py-36"
      >
        <div className="mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-16 sm:gap-24">
          {/* Right-entering chapter eyebrow */}
          <div
            ref={pdBridgeEyebrowRef}
            className="ml-auto max-w-md text-left sm:text-right will-change-transform"
          >
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#657451]">
              Chapter 05 · {p5.location}
            </p>
            <p className="mt-2 font-sans text-sm tracking-wide text-[#34352F]/65">
              {p5.tagline}
            </p>
          </div>

          {/* Right-aligned large masked editorial statement */}
          <h2 className="ml-auto max-w-5xl text-left font-serif text-[clamp(2.4rem,5.4vw,5.1rem)] font-normal leading-[1.06] tracking-tight text-[#34352F] sm:text-right">
            <span className="block overflow-hidden">
              <span ref={pdBridgeMask1Ref} className="block will-change-transform">
                A final perspective
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                ref={pdBridgeMask2Ref}
                className="block italic text-[#657451] will-change-transform"
              >
                in gated plotted living.
              </span>
            </span>
          </h2>

          {/* Left-entering verified Dahira Residency overview */}
          <div
            ref={pdBridgeCopyRef}
            className="max-w-lg border-l border-[#D8C4A5] pl-6 will-change-transform"
          >
            <p className="font-sans text-base leading-relaxed text-[#34352F]/80 sm:text-lg">
              {p5.overview}
            </p>
            <p className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.26em] text-[#657451]">
              {p5.officialTitle}
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 05 — DAHIRA RESIDENCY (1080p Ground-to-Aerial Dusk Finale)
         ===================================================================== */}
      <section
        id="chapter-05"
        aria-label="Chapter 05: Dahira Residency"
        className="relative bg-[#25211B]"
      >
        <div
          data-pin-stage
          className="relative h-[100svh] w-full overflow-hidden bg-[#25211B]"
        >
          <div
            ref={ch05ScaleRef}
            className="absolute inset-0 h-full w-full will-change-transform"
          >
            <ChapterCanvasStage
              keyframes={m5.keyframes}
              progressRef={ch05Progress}
              ariaLabel="Dahira Residency architectural walkthrough"
              bgColor="#25211B"
            />
          </div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1D1914]/72 via-[#1D1914]/20 to-transparent" />

          <div className="pointer-events-none absolute left-5 top-20 z-10 max-w-xl sm:left-10 sm:top-24">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.26em] text-[#E8C58A]">
              Chapter 05 · {p5.location}
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2.1rem,4.2vw,3.75rem)] font-medium leading-[0.98] text-[#FFFBF4] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
              {p5.officialTitle}
            </h2>
          </div>

          <div className="pointer-events-none absolute bottom-8 left-5 right-5 z-10 flex flex-col justify-between gap-4 sm:bottom-12 sm:left-10 sm:right-10 sm:flex-row sm:items-end">
            <div className="max-w-lg rounded-2xl border border-[#D8C4A5]/45 bg-[#25211B]/82 px-5 py-4 text-[#F8F5EC] backdrop-blur-md sm:px-6 sm:py-5">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E8C58A]">
                {s5.eyebrow}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[#FFFBF4] sm:text-3xl">
                {s5.title}
              </h3>
              <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#F8F5EC]/85">
                {s5.description}
              </p>
            </div>

            <a
              href="#contact"
              className="pointer-events-auto inline-flex w-fit items-center gap-2 rounded-full border border-[#E8C58A]/80 bg-[#E8C58A] px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#25211B] transition-colors hover:bg-[#FFFBF4]"
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
