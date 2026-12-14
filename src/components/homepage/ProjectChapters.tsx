"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ALL_PROJECTS } from "@/data/projects";
import { PROJECT_VIDEO_MAP } from "@/data/project-videos";
import { NativeVideoStage } from "./NativeVideoStage";
import { clamp } from "@/lib/utils";

const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@Drushika-Real-Estate";

gsap.registerPlugin(ScrollTrigger);

interface ProjectChaptersProps {
  onActiveChapterChange?: (chapterIdx: number) => void;
  activeChapterProgressRef?: React.MutableRefObject<number>;
}

interface ChapterTheme {
  bg: string;
  text: string;
  accent: string;
  muted: string;
}

const CHAPTER_THEMES: ChapterTheme[] = [
  // 01 Ayodhyapuram: Warm Ivory & Dark Olive
  { bg: "#F4F0E5", text: "#25251F", accent: "#4D593D", muted: "#4D593D" },
  // 02 Vrindavan: Deep Olive & Warm Ivory
  { bg: "#626D4B", text: "#F4F0E5", accent: "#F4F0E5", muted: "#F4F0E5" },
  // 03 Dahira Residency: Charcoal, Muted Sage & Sandstone
  { bg: "#25251F", text: "#F4F0E5", accent: "#B68B68", muted: "#A6AD91" },
  // 04 Drushika Premium: Warm Ivory & Deep Olive
  { bg: "#F4F0E5", text: "#25251F", accent: "#4D593D", muted: "#626D4B" },
  // 05 Drushika Imperial: Charcoal, Muted Sage & Sandstone
  { bg: "#25251F", text: "#F4F0E5", accent: "#B68B68", muted: "#A6AD91" },
];

export function ProjectChapters({
  onActiveChapterChange,
  activeChapterProgressRef,
}: ProjectChaptersProps) {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  const secondaryBoxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tertiaryBoxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const subTitleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const editorialRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dividerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerCardRefs = useRef<(HTMLDivElement | null)[]>([]);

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
    const firstSection = sectionRefs.current[0];
    if (!firstSection) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          isMobile: "(max-width: 1023px)",
        },
        (context) => {
          const { isDesktop } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
          };

          ALL_PROJECTS.forEach((_, idx) => {
            const sectionEl = sectionRefs.current[idx];
            if (!sectionEl) return;

            const nextSectionEl = sectionRefs.current[idx + 1] ?? null;
            const contactEl =
              idx === ALL_PROJECTS.length - 1
                ? document.getElementById("contact")
                : null;
            const incomingEl = nextSectionEl ?? contactEl;

            const titleEl = titleRefs.current[idx];
            const subEl = subTitleRefs.current[idx];
            const edEl = editorialRefs.current[idx];
            const secEl = secondaryBoxRefs.current[idx];
            const terEl = tertiaryBoxRefs.current[idx];
            const divEl = dividerRefs.current[idx];
            const innerEl = innerCardRefs.current[idx];

            // Use GSAP quickSetter for zero-allocation 60fps transform updates
            const setTitleX = titleEl ? gsap.quickSetter(titleEl, "x", "px") : null;
            const setTitleY = titleEl ? gsap.quickSetter(titleEl, "y", "px") : null;
            const setSubX = subEl ? gsap.quickSetter(subEl, "x", "px") : null;
            const setSubY = subEl ? gsap.quickSetter(subEl, "y", "px") : null;
            const setEdY = edEl ? gsap.quickSetter(edEl, "y", "px") : null;
            const setSecY = secEl ? gsap.quickSetter(secEl, "y", "px") : null;
            const setTerY = terEl ? gsap.quickSetter(terEl, "y", "px") : null;

            // Stacked-card depth recess as the incoming card (next project or Contact) overlaps this card
            if (!reducedMotion && incomingEl && innerEl) {
              gsap.fromTo(
                innerEl,
                { scale: 1, opacity: 1 },
                {
                  scale: 0.965,
                  opacity: 0.62,
                  ease: "none",
                  scrollTrigger: {
                    trigger: incomingEl,
                    start: "top bottom",
                    end: "top top",
                    scrub: true,
                  },
                }
              );
            }

            ScrollTrigger.create({
              id: `chapter-st-${idx}`,
              trigger: sectionEl,
              start: "top 85%",
              endTrigger: incomingEl ?? sectionEl,
              end: incomingEl ? "top 15%" : "bottom 15%",
              scrub: true,
              onEnter: () => reportHud(idx, 0),
              onEnterBack: () => reportHud(idx, 1),
              onLeave: () => {
                if (idx === ALL_PROJECTS.length - 1) reportHud(-1, 0);
              },
              onLeaveBack: () => {
                if (idx === 0) reportHud(-1, 0);
              },
              onUpdate: (self) => {
                const p = self.progress;
                reportHud(idx, p);
                if (reducedMotion) return;

                // Centered parallax range (-0.5 -> +0.5) so elements settle cleanly in viewport center
                const drift = p - 0.5;
                const reveal = clamp(p / 0.28, 0, 1);

                if (divEl) {
                  divEl.style.transform = `scaleX(${(0.35 + reveal * 0.65).toFixed(3)})`;
                }

                if (idx === 0) {
                  // 01 AYODHYAPURAM: Unified headline drifts left, subtitle counter-drifts right, editorial rises subtly
                  setTitleX?.(isDesktop ? drift * -48 : 0);
                  setTitleY?.(drift * -12);
                  setSubX?.(isDesktop ? drift * 36 : 0);
                  setEdY?.((1 - reveal) * 20 + drift * -12);
                  setSecY?.(drift * 32);
                } else if (idx === 1) {
                  // 02 VRINDAVAN: Unified VRINDAVAN glides horizontally & up, secondary panel & editorial counter-drift
                  setTitleX?.(isDesktop ? drift * 48 : 0);
                  setTitleY?.(drift * -16);
                  setSubX?.(isDesktop ? drift * -30 : 0);
                  setEdY?.((1 - reveal) * 22 + drift * -10);
                  setSecY?.(drift * 26);
                } else if (idx === 2) {
                  // 03 DAHIRA RESIDENCY: DAHIRA sweeps horizontally across wall, panels counter-drift vertically
                  setTitleX?.(isDesktop ? drift * -56 : 0);
                  setEdY?.((1 - reveal) * 20 + drift * -12);
                  setSecY?.(drift * 32);
                  setTerY?.(drift * -22);
                } else if (idx === 3) {
                  // 04 DRUSHIKA PREMIUM: PREMIUM & Living. glide in opposite horizontal paths
                  setTitleX?.(isDesktop ? drift * 44 : 0);
                  setTitleY?.(drift * -14);
                  setSubX?.(isDesktop ? drift * -36 : 0);
                  setSubY?.(drift * 14);
                  setEdY?.((1 - reveal) * 18 + drift * -12);
                  setSecY?.(drift * 26);
                } else if (idx === 4) {
                  // 05 DRUSHIKA IMPERIAL: Monumental IMPERIAL sweeps broadly, detail panels counter-float
                  setTitleX?.(isDesktop ? drift * -64 : 0);
                  setTitleY?.(drift * 14);
                  setEdY?.((1 - reveal) * 20 + drift * -12);
                  setSecY?.(drift * 30);
                  setTerY?.(drift * -28);
                }

                if (edEl) {
                  edEl.style.opacity = clamp(0.45 + reveal * 0.55, 0, 1).toFixed(3);
                }
              },
            });
          });
        }
      );
    });

    return () => ctx.revert();
  }, [reportHud]);

  return (
    <>
      {ALL_PROJECTS.map((proj, idx) => {
        const chapterId = `chapter-${String(idx + 1).padStart(2, "0")}`;
        const theme = CHAPTER_THEMES[idx];
        const videoSrc = PROJECT_VIDEO_MAP[proj.slug];

        return (
          <section
            key={proj.slug}
            id={chapterId}
            ref={(el) => {
              sectionRefs.current[idx] = el;
            }}
            aria-label={`Chapter ${String(idx + 1).padStart(2, "0")}: ${proj.officialTitle}`}
            className="sticky top-0 flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip border-t border-[#B68B68]/30 px-5 pt-12 pb-6 shadow-[0_-18px_45px_rgba(37,37,31,0.2)] sm:px-10 sm:pt-14 sm:pb-8 lg:px-12 lg:pt-[52px] lg:pb-6"
            style={{
              backgroundColor: theme.bg,
              color: theme.text,
              zIndex: 10 + idx,
            }}
          >
            <div
              ref={(el) => {
                innerCardRefs.current[idx] = el;
              }}
              className="flex flex-1 flex-col justify-between origin-top will-change-transform"
            >
            {/* Consistent Safe-Area Project Number & Location Header */}
            <div className="relative z-30">
              <div className="flex items-center justify-between gap-4 pb-2.5">
                <div className="inline-flex items-center gap-2">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: theme.accent }}
                  />
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em]">
                    0{idx + 1} / {proj.officialTitle} — {proj.location}
                  </span>
                </div>
                <span
                  className="hidden font-sans text-[10px] font-semibold uppercase tracking-[0.24em] lg:inline"
                  style={{ color: theme.muted }}
                >
                  {proj.tagline}
                </span>
              </div>
              <div
                ref={(el) => {
                  dividerRefs.current[idx] = el;
                }}
                className="h-[1px] w-full origin-left bg-current/20 will-change-transform"
              />
            </div>

            {/* ============================================================
                PROJECT 01 — DRUSHIKA AYODHYAPURAM: Heritage Typography Collision
               ============================================================ */}
            {idx === 0 && (
              <div className="relative mt-3 mb-auto flex flex-col gap-[clamp(1rem,2vh,1.5rem)] py-1 sm:mt-4 sm:py-2 lg:mt-5">
                <div
                  ref={(el) => {
                    titleRefs.current[0] = el;
                  }}
                  className="relative z-20 will-change-transform"
                >
                  <h2 className="font-serif text-[clamp(2.35rem,5.4vw,4.9rem)] font-medium uppercase leading-[0.92] tracking-[-0.018em] text-[#25251F]">
                    AYODHYAPURAM
                  </h2>
                </div>

                {/* Primary Medium 16:9 Video + Secondary 4:5 Video Panel */}
                <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-7">
                  <div
                    data-video-box
                    className="relative aspect-video w-full overflow-hidden rounded-none border border-[#25251F]/15 lg:w-[56vw] lg:max-h-[48svh]"
                  >
                    <NativeVideoStage
                      video={videoSrc}
                      ariaLabel={`${proj.officialTitle} primary walkthrough`}
                      isPriority={true}
                    />
                  </div>

                  <div
                    ref={(el) => {
                      secondaryBoxRefs.current[0] = el;
                    }}
                    className="relative hidden aspect-[4/5] w-[22vw] max-h-[44svh] overflow-hidden rounded-none border border-[#25251F]/15 will-change-transform lg:mt-4 lg:block"
                  >
                    <NativeVideoStage
                      video={videoSrc}
                      startOffsetSec={18}
                      ariaLabel={`${proj.officialTitle} heritage sandstone detail`}
                    />
                  </div>
                </div>

                <div className="relative z-20 flex flex-col gap-4 lg:mt-1 lg:flex-row lg:items-end lg:justify-between">
                  <div
                    ref={(el) => {
                      subTitleRefs.current[0] = el;
                    }}
                    className="will-change-transform"
                  >
                    <p className="font-serif text-[clamp(1.6rem,2.8vw,2.4rem)] italic leading-[1.08] text-[#25251F]">
                      Heritage Plotted Living.
                    </p>
                    <p className="mt-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#4D593D]">
                      Heritage · Sandstone · Plotted Living
                    </p>
                  </div>

                  <div
                    data-editorial-panel
                    ref={(el) => {
                      editorialRefs.current[0] = el;
                    }}
                    className="flex max-w-xl flex-col items-start gap-3 will-change-transform lg:items-end lg:text-right"
                  >
                    <p className="font-sans text-xs leading-[1.65] text-[#25251F]/85 sm:text-[13px] lg:text-sm">
                      {proj.overview}
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4D593D]">
                        {proj.amenities.slice(0, 2).join(" · ")}
                      </span>
                      <a
                        href={YOUTUBE_CHANNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#25251F]/40 px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#25251F] transition-colors hover:bg-[#25251F] hover:text-[#F4F0E5]"
                      >
                        <span>Explore</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                PROJECT 02 — DRUSHIKA VRINDAVAN: Floating Typography (Olive)
               ============================================================ */}
            {idx === 1 && (
              <div className="relative mt-3 mb-auto flex flex-col gap-6 py-1 sm:mt-4 sm:py-2 lg:mt-5 lg:gap-7">
                <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-0">
                  <div
                    data-video-box
                    className="relative z-10 aspect-video w-full overflow-hidden rounded-none border border-[#F4F0E5]/25 lg:w-[56vw] lg:max-h-[48svh]"
                  >
                    <NativeVideoStage
                      video={videoSrc}
                      ariaLabel={`${proj.officialTitle} landscape walkthrough`}
                      isPriority={true}
                    />
                  </div>

                  <div
                    ref={(el) => {
                      titleRefs.current[1] = el;
                    }}
                    className="relative z-20 will-change-transform lg:-ml-14"
                  >
                    <h2 className="font-serif text-[clamp(2.4rem,5.4vw,4.8rem)] font-medium uppercase leading-[0.9] tracking-[-0.018em] text-[#FFFFFF] [text-shadow:0_1px_3px_rgba(20,22,15,0.95),0_4px_20px_rgba(20,22,15,0.75)]">
                      VRINDAVAN
                    </h2>
                  </div>
                </div>

                <div className="relative z-20 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:gap-6">
                    <div
                      ref={(el) => {
                        subTitleRefs.current[1] = el;
                      }}
                      className="will-change-transform"
                    >
                      <p className="font-serif text-[clamp(1.65rem,2.8vw,2.5rem)] italic leading-[1.08] text-[#F4F0E5]">
                        Devotion &amp; Serenity.
                      </p>
                      <p className="mt-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F4F0E5]/85">
                        Sandstone · Vatikas · Super Corridor
                      </p>
                    </div>

                    <div
                      ref={(el) => {
                        secondaryBoxRefs.current[1] = el;
                      }}
                      className="relative hidden aspect-video w-[25vw] max-h-[24svh] overflow-hidden rounded-none border border-[#F4F0E5]/25 will-change-transform lg:block"
                    >
                      <NativeVideoStage
                        video={videoSrc}
                        startOffsetSec={22}
                        ariaLabel={`${proj.officialTitle} landscaped gardens`}
                      />
                    </div>
                  </div>

                  <div
                    data-editorial-panel
                    ref={(el) => {
                      editorialRefs.current[1] = el;
                    }}
                    className="max-w-md space-y-3 will-change-transform lg:text-right"
                  >
                    <p className="font-sans text-xs leading-[1.65] text-[#F4F0E5]/95 sm:text-[13px] lg:text-sm">
                      {proj.overview}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 lg:justify-end">
                      <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F4F0E5]/85">
                        {proj.amenities.slice(0, 2).join(" · ")}
                      </span>
                      <a
                        href={YOUTUBE_CHANNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#F4F0E5]/55 px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F4F0E5] transition-colors hover:bg-[#F4F0E5] hover:text-[#25251F]"
                      >
                        <span>Explore</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                PROJECT 03 — DAHIRA RESIDENCY: Editorial Film Wall (Charcoal)
               ============================================================ */}
            {idx === 2 && (
              <div className="relative mt-3 mb-auto flex flex-col gap-[clamp(0.75rem,1.6vh,1.15rem)] py-1 sm:mt-4 sm:py-2 lg:mt-5">
                <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-6">
                  <div
                    data-video-box
                    className="relative aspect-video w-full overflow-hidden rounded-none border border-[#B68B68]/25 lg:w-[56vw] lg:max-h-[44svh]"
                  >
                    <NativeVideoStage
                      video={videoSrc}
                      ariaLabel={`${proj.officialTitle} film wall main`}
                    />
                  </div>

                  <div
                    ref={(el) => {
                      secondaryBoxRefs.current[2] = el;
                    }}
                    className="relative hidden aspect-[3/4] w-[20vw] max-h-[44svh] overflow-hidden rounded-none border border-[#B68B68]/25 will-change-transform lg:block"
                  >
                    <NativeVideoStage
                      video={videoSrc}
                      startOffsetSec={16}
                      ariaLabel={`${proj.officialTitle} domed gazebo detail`}
                    />
                  </div>
                </div>

                <div
                  ref={(el) => {
                    titleRefs.current[2] = el;
                  }}
                  className="relative z-20 will-change-transform"
                >
                  <h2 className="font-serif text-[clamp(2.4rem,5.2vw,4.75rem)] font-medium uppercase leading-[0.92] tracking-[0.03em] text-[#F4F0E5]">
                    DAHIRA RESIDENCY
                  </h2>
                </div>

                <div className="relative z-20 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                  <div
                    ref={(el) => {
                      tertiaryBoxRefs.current[2] = el;
                    }}
                    className="relative hidden aspect-[21/9] w-[38vw] max-h-[22svh] overflow-hidden rounded-none border border-[#B68B68]/25 will-change-transform lg:block"
                  >
                    <NativeVideoStage
                      video={videoSrc}
                      startOffsetSec={34}
                      ariaLabel={`${proj.officialTitle} panoramic view`}
                    />
                  </div>

                  <div
                    data-editorial-panel
                    ref={(el) => {
                      editorialRefs.current[2] = el;
                    }}
                    className="max-w-lg space-y-3.5 will-change-transform lg:text-right"
                  >
                    <p className="font-sans text-xs leading-[1.65] text-[#F4F0E5]/90 sm:text-[13px] lg:text-sm">
                      {proj.overview}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 lg:justify-end">
                      <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B68B68]">
                        {proj.amenities.slice(0, 3).join(" · ")}
                      </span>
                      <a
                        href={YOUTUBE_CHANNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#B68B68]/65 px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F4F0E5] transition-colors hover:bg-[#B68B68] hover:text-[#25251F]"
                      >
                        <span>Explore</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                PROJECT 04 — DRUSHIKA PREMIUM: Architectural Typography Window
               ============================================================ */}
            {idx === 3 && (
              <div className="relative mt-3 mb-auto grid items-center gap-6 py-1 sm:mt-4 sm:py-2 lg:mt-5 lg:grid-cols-12 lg:gap-8">
                <div className="relative z-20 flex flex-col justify-between gap-4 lg:col-span-3 lg:h-full lg:py-6">
                  <div
                    ref={(el) => {
                      titleRefs.current[3] = el;
                    }}
                    className="will-change-transform"
                  >
                    <h2 className="font-serif text-[clamp(2.3rem,4.6vw,4.15rem)] font-medium uppercase leading-[0.92] tracking-[0.015em] text-[#25251F]">
                      PREMIUM
                    </h2>
                  </div>

                  <div
                    ref={(el) => {
                      subTitleRefs.current[3] = el;
                    }}
                    className="hidden will-change-transform lg:block"
                  >
                    <p className="font-serif text-[clamp(2.2rem,4.2vw,3.6rem)] italic leading-[0.95] text-[#4D593D]">
                      Living.
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex justify-center lg:col-span-5">
                  <div
                    data-video-box
                    className="relative aspect-video w-full overflow-hidden rounded-none border border-[#25251F]/15 lg:aspect-[3/4] lg:w-[30vw] lg:max-h-[68svh]"
                  >
                    <NativeVideoStage
                      video={videoSrc}
                      ariaLabel={`${proj.officialTitle} architectural vertical window`}
                    />
                  </div>
                </div>

                <div
                  data-editorial-panel
                  ref={(el) => {
                    editorialRefs.current[3] = el;
                  }}
                  className="relative z-20 space-y-4 will-change-transform lg:col-span-4"
                >
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#626D4B]">
                    04 · {proj.tagline}
                  </p>
                  <p className="font-sans text-xs leading-[1.65] text-[#25251F]/90 sm:text-[13px] lg:text-sm">
                    {proj.overview}
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4D593D]">
                    {proj.amenities.slice(0, 3).map((a) => (
                      <span key={a} className="border-b border-[#B68B68]/60 pb-0.5">
                        {a}
                      </span>
                    ))}
                  </div>

                  <div
                    ref={(el) => {
                      secondaryBoxRefs.current[3] = el;
                    }}
                    className="relative hidden aspect-video w-[18vw] max-h-[16svh] overflow-hidden rounded-none border border-[#25251F]/15 will-change-transform xl:block"
                  >
                    <NativeVideoStage
                      video={videoSrc}
                      startOffsetSec={20}
                      ariaLabel={`${proj.officialTitle} promenade view`}
                    />
                  </div>

                  <div>
                    <a
                      href={YOUTUBE_CHANNEL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#25251F]/40 px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#25251F] transition-colors hover:bg-[#25251F] hover:text-[#F4F0E5]"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                PROJECT 05 — DRUSHIKA IMPERIAL: Monumental Typography Finale
               ============================================================ */}
            {idx === 4 && (
              <div className="relative mt-3 mb-auto flex flex-col gap-[clamp(1rem,2vh,1.5rem)] py-1 sm:mt-4 sm:py-2 lg:mt-5">
                <div
                  ref={(el) => {
                    titleRefs.current[4] = el;
                  }}
                  className="relative z-20 will-change-transform"
                >
                  <h2 className="font-serif text-[clamp(2.75rem,6.6vw,5.8rem)] font-medium uppercase leading-[0.88] tracking-[-0.02em] text-[#F4F0E5]">
                    IMPERIAL
                  </h2>
                </div>

                <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="order-2 flex flex-col justify-between gap-5 lg:order-1 lg:w-[30vw]">
                    <div
                      ref={(el) => {
                        secondaryBoxRefs.current[4] = el;
                      }}
                      className="relative hidden aspect-video w-[22vw] max-h-[20svh] overflow-hidden rounded-none border border-[#B68B68]/25 will-change-transform lg:mt-6 lg:block"
                    >
                      <NativeVideoStage
                        video={videoSrc}
                        startOffsetSec={14}
                        ariaLabel={`${proj.officialTitle} entrance plaza`}
                      />
                    </div>

                    <div
                      data-editorial-panel
                      ref={(el) => {
                        editorialRefs.current[4] = el;
                      }}
                      className="space-y-3 will-change-transform"
                    >
                      <p className="font-sans text-xs leading-[1.65] text-[#F4F0E5]/90 sm:text-[13px] lg:text-sm">
                        {proj.overview}
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B68B68]">
                        {proj.amenities.slice(0, 3).map((a) => (
                          <span key={a}>{a}</span>
                        ))}
                      </div>
                      <a
                        href={YOUTUBE_CHANNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#B68B68]/65 px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F4F0E5] transition-colors hover:bg-[#B68B68] hover:text-[#25251F]"
                      >
                        <span>Explore</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="relative order-1 flex items-start gap-5 lg:order-2">
                    <div
                      data-video-box
                      className="relative aspect-video w-full overflow-hidden rounded-none border border-[#B68B68]/25 lg:w-[54vw] lg:max-h-[52svh]"
                    >
                      <NativeVideoStage
                        video={videoSrc}
                        ariaLabel={`${proj.officialTitle} monumental finale`}
                      />
                    </div>

                    <div
                      ref={(el) => {
                        tertiaryBoxRefs.current[4] = el;
                      }}
                      className="relative hidden aspect-[4/5] w-[12vw] max-h-[26svh] overflow-hidden rounded-none border border-[#B68B68]/25 will-change-transform xl:block"
                    >
                      <NativeVideoStage
                        video={videoSrc}
                        startOffsetSec={30}
                        ariaLabel={`${proj.officialTitle} lily pond detail`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
            </div>
          </section>
        );
      })}
    </>
  );
}
