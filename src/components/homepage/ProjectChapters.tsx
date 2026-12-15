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
  // 01 Ayodhyapuram: Cream + Sand + Cacao + Graphite
  { bg: "#F6EDE2", text: "#2F2F2F", accent: "#6B4F3E", muted: "#6B4F3E" },
  // 02 Vrindavan: Exact Reference 2 Warm Olive Gradient + Cream
  { bg: "#5E6540", text: "#F6EDE2", accent: "#F6EDE2", muted: "#F6EDE2" },
  // 03 Dahira Residency: Exact Reference 1 Deep Earthy Olive-Charcoal + Cream
  { bg: "#373629", text: "#F6EDE2", accent: "#D1B89F", muted: "#D1B89F" },
  // 04 Drushika Premium: Cream/Sand + Olive + Graphite
  { bg: "#EFE4D6", text: "#2F2F2F", accent: "#6B7058", muted: "#6B7058" },
  // 05 Drushika Imperial: Sand + Cream + Cacao + Graphite
  { bg: "#D1B89F", text: "#2F2F2F", accent: "#6B4F3E", muted: "#6B4F3E" },
];

export function ProjectChapters({
  onActiveChapterChange,
  activeChapterProgressRef,
}: ProjectChaptersProps) {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  const primaryBoxRefs = useRef<(HTMLDivElement | null)[]>([]);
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
            const landmarksEl =
              idx === ALL_PROJECTS.length - 1
                ? document.getElementById("five-landmarks") ??
                  document.getElementById("contact")
                : null;
            const incomingEl = nextSectionEl ?? landmarksEl;

            const titleEl = titleRefs.current[idx];
            const subEl = subTitleRefs.current[idx];
            const edEl = editorialRefs.current[idx];
            const priEl = primaryBoxRefs.current[idx];
            const secEl = secondaryBoxRefs.current[idx];
            const terEl = tertiaryBoxRefs.current[idx];
            const divEl = dividerRefs.current[idx];
            const innerEl = innerCardRefs.current[idx];

            // Use GSAP quickSetter for zero-allocation 60fps transform updates
            const setTitleX = titleEl ? gsap.quickSetter(titleEl, "x", "px") : null;
            const setTitleY = titleEl ? gsap.quickSetter(titleEl, "y", "px") : null;
            const setSubX = subEl ? gsap.quickSetter(subEl, "x", "px") : null;
            const setSubY = subEl ? gsap.quickSetter(subEl, "y", "px") : null;
            const setEdX = edEl ? gsap.quickSetter(edEl, "x", "px") : null;
            const setEdY = edEl ? gsap.quickSetter(edEl, "y", "px") : null;
            const setPriY = priEl ? gsap.quickSetter(priEl, "y", "px") : null;
            const setPriScale = priEl ? gsap.quickSetter(priEl, "scale") : null;
            const setSecY = secEl ? gsap.quickSetter(secEl, "y", "px") : null;
            const setTerY = terEl ? gsap.quickSetter(terEl, "y", "px") : null;

            // Stacked-card depth recess as the incoming card (next project or Contact) overlaps this card
            if (incomingEl && innerEl) {
              let isCardCovered = false;
              const setCovered = (covered: boolean) => {
                if (covered !== isCardCovered) {
                  isCardCovered = covered;
                  sectionEl.dataset.stackCovered = covered ? "true" : "false";
                  window.dispatchEvent(new Event("drushika:stack-change"));
                }
              };

              if (!reducedMotion) {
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
                      onUpdate: (st) => setCovered(st.progress >= 0.96),
                      onLeave: () => setCovered(true),
                      onEnterBack: () => setCovered(false),
                      onLeaveBack: () => setCovered(false),
                    },
                  }
                );
              } else {
                ScrollTrigger.create({
                  trigger: incomingEl,
                  start: "top top",
                  onEnter: () => setCovered(true),
                  onLeaveBack: () => setCovered(false),
                });
              }
            }

            ScrollTrigger.create({
              id: `chapter-st-${idx}`,
              trigger: sectionEl,
              start: "top 85%",
              endTrigger: incomingEl ?? sectionEl,
              end: incomingEl ? "top 15%" : "bottom 15%",
              scrub: true,
              invalidateOnRefresh: true,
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
                  // 01 AYODHYAPURAM: Arch scale-up reveal + left/right text counter-drift
                  setPriScale?.(0.94 + reveal * 0.06);
                  setPriY?.((1 - reveal) * 24);
                  setTitleX?.(isDesktop ? drift * -48 : 0);
                  setTitleY?.(drift * -12);
                  setSubX?.(isDesktop ? drift * 36 : 0);
                  setEdY?.((1 - reveal) * 20 + drift * -12);
                  setSecY?.(drift * 32);
                } else if (idx === 1) {
                  // 02 VRINDAVAN: Reference 2 — Cusped Mughal Arch + Right Editorial Reveal
                  setPriScale?.(0.96 + reveal * 0.04);
                  setTitleX?.(isDesktop ? (1 - reveal) * 28 : 0);
                  setEdY?.((1 - reveal) * 22 + drift * -10);
                } else if (idx === 2) {
                  // 03 DAHIRA RESIDENCY: Reference 1 — Organic Tilted Oval Arch + Right Editorial Reveal
                  setPriScale?.(0.95 + reveal * 0.05);
                  setTitleX?.(isDesktop ? (1 - reveal) * 32 : 0);
                  setEdY?.((1 - reveal) * 20 + drift * -10);
                } else if (idx === 3) {
                  // 04 DRUSHIKA PREMIUM: Vertical arch depth rise + right editorial glide
                  setPriY?.((1 - reveal) * 28);
                  setPriScale?.(0.95 + reveal * 0.05);
                  setTitleX?.(isDesktop ? drift * 40 : 0);
                  setTitleY?.(drift * -14);
                  setSubX?.(isDesktop ? drift * -32 : 0);
                  setSubY?.(drift * 14);
                  setEdX?.(isDesktop ? (1 - reveal) * 28 : 0);
                  setEdY?.((1 - reveal) * 16 + drift * -10);
                  setSecY?.(drift * 24);
                } else if (idx === 4) {
                  // 05 DRUSHIKA IMPERIAL: Monumental sweep + grand arch scale reveal
                  setPriScale?.(0.94 + reveal * 0.06);
                  setTitleX?.(isDesktop ? drift * -56 : 0);
                  setTitleY?.(drift * 12);
                  setEdY?.((1 - reveal) * 20 + drift * -12);
                  setSecY?.(drift * 28);
                  setTerY?.(drift * -26);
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
            className="fold-safe-container relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip border-t border-[#D1B89F]/70 px-5 pt-12 pb-8 shadow-[0_-18px_45px_rgba(47,47,47,0.12)] sm:px-10 sm:pt-14 sm:pb-10 lg:px-12 lg:pt-[52px] lg:pb-6 lg:[@media(min-height:650px)]:sticky lg:[@media(min-height:650px)]:top-0"
            style={{
              backgroundColor: theme.bg,
              backgroundImage:
                idx === 0
                  ? "radial-gradient(ellipse 75% 65% at 15% 20%, rgba(209, 184, 159, 0.28) 0%, transparent 60%), radial-gradient(circle at 88% 85%, rgba(107, 79, 62, 0.08) 0%, transparent 55%), linear-gradient(135deg, #F8F1E8 0%, #F4E9DC 55%, #EDE0D0 100%)"
                  : idx === 1
                    ? "radial-gradient(ellipse 65% 65% at 24% 38%, rgba(112, 121, 88, 0.55) 0%, transparent 62%), radial-gradient(ellipse 55% 55% at 88% 15%, rgba(65, 71, 47, 0.82) 0%, transparent 60%), radial-gradient(ellipse 60% 60% at 82% 88%, rgba(65, 71, 47, 0.88) 0%, transparent 65%), linear-gradient(135deg, #707958 0%, #626D4B 36%, #515A39 70%, #41472F 100%)"
                    : idx === 2
                      ? "radial-gradient(ellipse 70% 65% at 25% 55%, rgba(92, 85, 62, 0.36) 0%, transparent 65%), radial-gradient(circle at 88% 20%, rgba(28, 28, 21, 0.75) 0%, transparent 60%), linear-gradient(145deg, #353427 0%, #2B2A20 55%, #202018 100%)"
                      : idx === 3
                        ? "radial-gradient(ellipse 70% 60% at 85% 18%, rgba(246, 237, 226, 0.75) 0%, transparent 60%), radial-gradient(circle at 12% 85%, rgba(107, 112, 88, 0.12) 0%, transparent 55%), linear-gradient(150deg, #F3E9DC 0%, #ECE0D0 55%, #E4D5C2 100%)"
                        : "radial-gradient(ellipse 75% 65% at 18% 22%, rgba(246, 237, 226, 0.36) 0%, transparent 60%), radial-gradient(circle at 85% 82%, rgba(107, 79, 62, 0.18) 0%, transparent 58%), linear-gradient(140deg, #D8C1AA 0%, #CEB398 55%, #C3A588 100%)",
              color: theme.text,
              zIndex: 10 + idx,
            }}
          >
            {/* 01 Ayodhyapuram: Refined Sandstone Grain & Architectural Course Linework */}
            {idx === 0 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-[0.035]"
                  style={{
                    backgroundImage:
                      "radial-gradient(#6B4F3E 0.75px, transparent 0.75px)",
                    backgroundSize: "12px 12px",
                  }}
                />
                <div className="absolute inset-x-0 top-[28%] h-[1px] bg-[#6B4F3E]/[0.07]" />
                <div className="absolute left-[42%] top-0 h-full w-[1px] bg-[#6B4F3E]/[0.06]" />
                <div className="absolute -left-24 -bottom-24 h-[52vh] w-[38vw] rounded-t-[999px] border border-[#6B4F3E]/[0.08]" />
              </div>
            )}

            {/* 02 Vrindavan: Refined Plaster/Stone Olive Texture, Soft Botanical Shadows & Delicate Natural Foliage */}
            {idx === 1 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
              >
                {/* Fine architectural plaster/stone micro-grain */}
                <div
                  className="absolute inset-0 opacity-[0.055]"
                  style={{
                    backgroundImage:
                      "radial-gradient(#F6EDE2 0.7px, transparent 0.7px), radial-gradient(#1E2310 0.7px, transparent 0.7px)",
                    backgroundSize: "9px 9px",
                    backgroundPosition: "0 0, 4.5px 4.5px",
                  }}
                />

                {/* Soft irregular organic tonal variation & diagonal botanical shadow bands */}
                <div
                  className="absolute inset-0 opacity-50"
                  style={{
                    backgroundImage:
                      "radial-gradient(ellipse 45% 40% at 62% 35%, rgba(124, 134, 86, 0.24) 0%, transparent 70%), radial-gradient(ellipse 40% 45% at 78% 72%, rgba(28, 32, 15, 0.38) 0%, transparent 72%), linear-gradient(126deg, transparent 18%, rgba(28, 33, 15, 0.36) 36%, transparent 52%, rgba(118, 128, 82, 0.18) 68%, rgba(24, 28, 12, 0.42) 90%)",
                  }}
                />

                {/* Subtle architectural horizontal & arched hairline detailing */}
                <div className="absolute right-[8%] top-[24%] h-[1px] w-44 bg-gradient-to-r from-transparent via-[#E8D5B5]/35 to-transparent" />
                <div className="absolute right-[12%] bottom-[18%] h-[34vh] w-[26vw] rounded-t-[999px] border border-[#F6EDE2]/[0.06]" />

                {/* Upper-left refined, tapered botanical olive-leaf sprig */}
                <svg
                  viewBox="0 0 240 220"
                  className="absolute -left-3 -top-3 h-44 w-48 opacity-75 drop-shadow-[0_6px_14px_rgba(18,22,10,0.42)] sm:h-52 sm:w-56"
                  fill="none"
                >
                  <path
                    d="M -6,12 C 26,28 58,52 98,92 M 26,30 C 46,20 68,12 92,6 M 52,48 C 40,74 28,100 18,128 M 72,66 C 98,54 122,42 146,28"
                    stroke="#38411E"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  {/* Tapered lanceolate olive leaves */}
                  <path d="M 16,18 Q 34,4 50,12 Q 34,24 16,18 Z" fill="#68763C" fillOpacity="0.88" />
                  <path d="M 44,14 Q 64,2 80,10 Q 62,22 44,14 Z" fill="#778746" fillOpacity="0.85" />
                  <path d="M 74,10 Q 94,-2 110,6 Q 92,18 74,10 Z" fill="#5D6A35" fillOpacity="0.85" />
                  <path d="M 88,52 Q 112,40 128,44 Q 108,58 88,52 Z" fill="#728142" fillOpacity="0.82" />
                  <path d="M 114,38 Q 136,24 152,26 Q 134,42 114,38 Z" fill="#637039" fillOpacity="0.85" />
                  <path d="M 46,54 Q 32,76 26,94 Q 44,78 46,54 Z" fill="#525E2E" fillOpacity="0.85" />
                  <path d="M 32,84 Q 18,106 14,124 Q 32,108 32,84 Z" fill="#616E38" fillOpacity="0.82" />
                  <path d="M 14,36 Q 2,56 0,74 Q 16,58 14,36 Z" fill="#69773D" fillOpacity="0.8" />
                </svg>

                {/* Upper-right & lower-right soft blurred botanical leaf shadows */}
                <svg
                  viewBox="0 0 240 200"
                  className="pointer-events-none absolute -right-4 -top-4 h-48 w-56 opacity-35 blur-[4px]"
                  fill="none"
                >
                  <path
                    d="M 245,14 C 195,38 155,66 118,98 M 205,32 C 172,20 142,18 118,24 M 185,48 C 154,54 128,68 108,86 M 224,24 C 204,58 186,88 168,114"
                    stroke="#1B200E"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>

                <svg
                  viewBox="0 0 240 200"
                  className="pointer-events-none absolute -bottom-4 -right-4 h-44 w-52 opacity-40 blur-[5px]"
                  fill="none"
                >
                  <path
                    d="M 245,186 C 198,154 160,122 126,88 M 212,164 C 176,162 146,150 124,132 M 192,148 C 162,134 138,114 120,92 M 228,174 C 208,136 190,104 174,76"
                    stroke="#1B200E"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            )}

            {/* 03 Dahira Residency: Architectural Surface Texture & Fine Geometric Linework */}
            {idx === 2 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(125deg, #D1B89F 0px, #D1B89F 1px, transparent 1px, transparent 28px)",
                  }}
                />
                <div className="absolute left-[46%] top-[12%] h-[76vh] w-[44vw] rounded-tl-[260px] rounded-br-[120px] border border-[#D1B89F]/[0.09]" />
                <div className="absolute right-[10%] bottom-[16%] h-[32vh] w-[24vw] rounded-t-[999px] border border-[#F6EDE2]/[0.06]" />
              </div>
            )}

            {/* 04 Drushika Premium: Contemporary Minimal Structured Grid Texture */}
            {idx === 3 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #6B7058 1px, transparent 1px), linear-gradient(to bottom, #6B7058 1px, transparent 1px)",
                    backgroundSize: "56px 56px",
                  }}
                />
                <div className="absolute left-[26%] top-0 h-full w-[1px] bg-[#6B7058]/[0.08]" />
                <div className="absolute right-[14%] bottom-[14%] h-[38vh] w-[28vw] rounded-tr-[140px] rounded-bl-[140px] border border-[#6B7058]/[0.08]" />
              </div>
            )}

            {/* 05 Drushika Imperial: Richer Layered Cross-Weave & Grand Plaza Arch Detailing */}
            {idx === 4 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(45deg, #6B4F3E 0px, #6B4F3E 1px, transparent 1px, transparent 24px), repeating-linear-gradient(-45deg, #6B4F3E 0px, #6B4F3E 1px, transparent 1px, transparent 24px)",
                  }}
                />
                <div className="absolute right-[6%] top-[10%] h-[78vh] w-[52vw] rounded-tl-[220px] border border-[#6B4F3E]/[0.1]" />
                <div className="absolute left-[10%] bottom-[12%] h-[30vh] w-[24vw] rounded-tr-[120px] border border-[#F6EDE2]/[0.2]" />
              </div>
            )}
            <div
              ref={(el) => {
                innerCardRefs.current[idx] = el;
              }}
              className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-between origin-top will-change-transform"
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
                PROJECT 01 — DRUSHIKA AYODHYAPURAM: Split Seam + Tall Sandstone Arch
               ============================================================ */}
            {idx === 0 && (
              <div className="relative mt-3 mb-auto grid items-center gap-6 py-1 sm:mt-4 sm:py-2 lg:mt-5 lg:grid-cols-12 lg:gap-8">
                <div className="relative z-20 flex flex-col justify-between gap-5 lg:col-span-5">
                  <div
                    ref={(el) => {
                      titleRefs.current[0] = el;
                    }}
                    className="will-change-transform"
                  >
                    <h2 className="font-serif text-[clamp(1.7rem,4.4vw,4rem)] font-medium uppercase leading-[0.94] tracking-[-0.018em] text-[#2F2F2F]">
                      AYODHYAPURAM
                    </h2>
                  </div>

                  <div
                    ref={(el) => {
                      subTitleRefs.current[0] = el;
                    }}
                    className="will-change-transform"
                  >
                    <p className="font-serif text-[clamp(1.5rem,2.4vw,2.1rem)] italic leading-[1.08] text-[#6B4F3E]">
                      Heritage Plotted Living.
                    </p>
                    <p className="mt-1 font-sans text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#6B7058]">
                      Heritage · Sandstone · Plotted Living
                    </p>
                  </div>

                  <div
                    data-editorial-panel
                    ref={(el) => {
                      editorialRefs.current[0] = el;
                    }}
                    className="flex max-w-lg flex-col items-start gap-3 will-change-transform"
                  >
                    <p className="font-sans text-xs leading-[1.65] text-[#2F2F2F]/85 sm:text-[13px] lg:text-sm">
                      {proj.overview}
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B4F3E]">
                        {proj.amenities.slice(0, 2).join(" · ")}
                      </span>
                      <a
                        href={YOUTUBE_CHANNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#6B4F3E]/55 px-5 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2F2F2F] transition-colors hover:bg-[#6B4F3E] hover:text-[#F6EDE2]"
                      >
                        <span>Explore</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div
                    ref={(el) => {
                      secondaryBoxRefs.current[0] = el;
                    }}
                    className="relative hidden aspect-[4/5] w-[14vw] max-h-[24svh] self-end overflow-hidden rounded-t-[84px] rounded-b-[12px] border border-[#6B4F3E]/30 will-change-transform lg:block"
                  >
                    <NativeVideoStage
                      video={videoSrc}
                      startOffsetSec={18}
                      ariaLabel={`${proj.officialTitle} heritage sandstone detail`}
                    />
                  </div>
                </div>

                <div className="relative z-10 flex justify-end lg:col-span-7">
                  <div
                    data-video-box
                    ref={(el) => {
                      primaryBoxRefs.current[0] = el;
                    }}
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[96px] rounded-b-[16px] border border-[#6B4F3E]/30 will-change-transform lg:max-w-[46vw] lg:max-h-[62svh] lg:rounded-t-[160px]"
                  >
                    <NativeVideoStage
                      video={videoSrc}
                      ariaLabel={`${proj.officialTitle} primary walkthrough`}
                      isPriority={true}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                PROJECT 02 — DRUSHIKA VRINDAVAN: Exact Template (Closed Cusped Arch + Gold/Ivory Outline)
               ============================================================ */}
            {idx === 1 && (
              <div className="relative mt-2 mb-auto grid flex-1 items-center gap-8 py-2 lg:mt-4 lg:grid-cols-12 lg:gap-12">
                {/* SVG ClipPath for Closed Cusped Mughal Arch with Rounded Bottom Corners */}
                <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
                  <defs>
                    <clipPath id="vrindavan-cusped-arch" clipPathUnits="objectBoundingBox">
                      <path d="M 0,0.955 C 0,0.985 0.015,1 0.045,1 L 0.955,1 C 0.985,1 1,0.985 1,0.955 L 1,0.36 C 1,0.24 0.91,0.18 0.80,0.175 C 0.77,0.17 0.74,0.115 0.67,0.088 C 0.59,0.058 0.535,0.025 0.5,0 C 0.465,0.025 0.41,0.058 0.33,0.088 C 0.26,0.115 0.23,0.17 0.20,0.175 C 0.09,0.18 0,0.24 0,0.36 Z" />
                    </clipPath>
                  </defs>
                </svg>

                {/* Left: Closed Cusped Arch Video Window with Thin Gold/Ivory Outline */}
                <div className="relative z-10 flex items-center justify-center lg:col-span-6">
                  <div
                    data-video-box
                    ref={(el) => {
                      primaryBoxRefs.current[1] = el;
                    }}
                    className="relative aspect-[4/4.2] w-full max-w-[540px] will-change-transform lg:max-h-[76svh]"
                  >
                    <div
                      className="h-full w-full overflow-hidden bg-[#232614]"
                      style={{ clipPath: "url(#vrindavan-cusped-arch)" }}
                    >
                      <NativeVideoStage
                        video={videoSrc}
                        ariaLabel={`${proj.officialTitle} sandstone colonnades walkthrough`}
                        isPriority={true}
                      />
                    </div>
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      <path
                        d="M 0.25,95.5 C 0.25,98.3 1.7,99.75 4.5,99.75 L 95.5,99.75 C 98.3,99.75 99.75,98.3 99.75,95.5 L 99.75,36 C 99.75,24 91,18 80,17.5 C 77,17 74,11.5 67,8.8 C 59,5.8 53.5,2.5 50,0.3 C 46.5,2.5 41,5.8 33,8.8 C 26,11.5 23,17 20,17.5 C 9,18 0.25,24 0.25,36 Z"
                        fill="none"
                        stroke="#E8D5B5"
                        strokeOpacity="0.82"
                        strokeWidth="0.45"
                      />
                    </svg>
                  </div>
                </div>

                {/* Right: 02/05 + Progress Line + VRINDAVAN + Description + EXPLORE */}
                <div className="relative z-20 flex flex-col justify-center gap-7 lg:col-span-6 lg:pl-8">
                  <div className="flex max-w-md items-center justify-between gap-6">
                    <span className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[#E8D5B5]">
                      02 / 05
                    </span>
                    <div className="h-[1px] w-28 bg-[#F6EDE2]/25">
                      <div className="h-full w-2/5 bg-[#E8D5B5]" />
                    </div>
                  </div>

                  <div
                    ref={(el) => {
                      titleRefs.current[1] = el;
                    }}
                    className="will-change-transform"
                  >
                    <h2 className="font-serif text-[clamp(1.9rem,5vw,4.5rem)] font-normal uppercase leading-[0.96] tracking-[0.04em] text-[#FFFFFF]">
                      VRINDAVAN
                    </h2>
                  </div>

                  <div
                    data-editorial-panel
                    ref={(el) => {
                      editorialRefs.current[1] = el;
                    }}
                    className="max-w-md space-y-6 border-t border-[#E8D5B5]/20 pt-5 will-change-transform"
                  >
                    <p className="font-sans text-xs leading-[1.78] text-[#F6EDE2]/90 sm:text-sm">
                      {proj.overview}
                    </p>
                    <div className="pt-1">
                      <a
                        href={YOUTUBE_CHANNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2.5 border-b border-[#E8D5B5]/60 pb-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F6EDE2] transition-colors hover:border-[#FFFFFF] hover:text-[#FFFFFF]"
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
                PROJECT 03 — DAHIRA RESIDENCY: Symmetrical Tall Dome Arch + Deep Charcoal-Olive
               ============================================================ */}
            {idx === 2 && (
              <div className="relative mt-2 mb-auto grid flex-1 items-center gap-8 pt-2 lg:mt-3 lg:grid-cols-12 lg:gap-12 lg:pt-0">
                {/* Left: Flush Bottom-Left Symmetrical Tall Dome Arch Window */}
                <div className="relative z-10 flex items-end justify-start lg:col-span-6 lg:self-end lg:-ml-12 lg:-mb-6">
                  <div
                    data-video-box
                    ref={(el) => {
                      primaryBoxRefs.current[2] = el;
                    }}
                    className="relative aspect-[4/4.4] w-full max-w-[540px] overflow-hidden rounded-t-[999px] border-t border-r border-[#D1B89F]/30 bg-[#2F2F2F] will-change-transform lg:h-[80svh] lg:max-w-none"
                  >
                    <NativeVideoStage
                      video={videoSrc}
                      ariaLabel={`${proj.officialTitle} domed gazebo and central park walkthrough`}
                    />
                  </div>
                </div>

                {/* Right: 03/05 + Progress Line + DAHIRA RESIDENCY + THE HEERA RESIDENCY + Copy + EXPLORE */}
                <div className="relative z-20 flex flex-col justify-center gap-5 lg:col-span-6 lg:pl-6">
                  <div className="flex max-w-md items-center justify-between gap-6">
                    <span className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[#D1B89F]">
                      03 / 05
                    </span>
                    <div className="h-[1px] w-28 bg-[#F6EDE2]/20">
                      <div className="h-full w-3/5 bg-[#F6EDE2]" />
                    </div>
                  </div>

                  <div
                    ref={(el) => {
                      titleRefs.current[2] = el;
                    }}
                    className="will-change-transform"
                  >
                    <h2 className="font-serif text-[clamp(1.85rem,4.7vw,4.35rem)] font-normal uppercase leading-[0.96] tracking-[0.02em] text-[#F6EDE2]">
                      DAHIRA
                      <br />
                      RESIDENCY
                    </h2>
                    <p className="mt-2 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#D1B89F]">
                      THE HEERA RESIDENCY
                    </p>
                  </div>

                  <div
                    data-editorial-panel
                    ref={(el) => {
                      editorialRefs.current[2] = el;
                    }}
                    className="max-w-md space-y-6 will-change-transform"
                  >
                    <p className="font-sans text-xs leading-[1.7] text-[#F6EDE2]/85 sm:text-sm">
                      {proj.overview}
                    </p>
                    <div>
                      <a
                        href={YOUTUBE_CHANNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2.5 border-b border-[#D1B89F]/55 pb-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F6EDE2] transition-colors hover:border-[#F6EDE2] hover:text-[#FFFFFF]"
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
                PROJECT 04 — DRUSHIKA PREMIUM: 3-Column Centered Tall Architectural Window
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
                    <h2 className="font-serif text-[clamp(1.9rem,4.6vw,4.15rem)] font-medium uppercase leading-[0.92] tracking-[0.015em] text-[#2F2F2F]">
                      PREMIUM
                    </h2>
                  </div>

                  <div
                    ref={(el) => {
                      subTitleRefs.current[3] = el;
                    }}
                    className="hidden will-change-transform lg:block"
                  >
                    <p className="font-serif text-[clamp(2.2rem,4.2vw,3.6rem)] italic leading-[0.95] text-[#6B7058]">
                      Living.
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex justify-center lg:col-span-5">
                  <div
                    data-video-box
                    ref={(el) => {
                      primaryBoxRefs.current[3] = el;
                    }}
                    className="relative aspect-video w-full overflow-hidden rounded-t-[84px] rounded-b-[16px] border border-[#6B7058]/30 will-change-transform lg:aspect-[3/4] lg:w-[30vw] lg:max-h-[68svh] lg:rounded-t-[200px]"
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
                  className="relative z-20 space-y-5 will-change-transform lg:col-span-4"
                >
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6B7058]">
                    04 · {proj.tagline}
                  </p>
                  <p className="font-sans text-xs leading-[1.65] text-[#2F2F2F]/85 sm:text-[13px] lg:text-sm">
                    {proj.overview}
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B4F3E]">
                    {proj.amenities.slice(0, 3).map((a) => (
                      <span key={a} className="border-b border-[#6B7058]/45 pb-0.5">
                        {a}
                      </span>
                    ))}
                  </div>

                  <div
                    ref={(el) => {
                      secondaryBoxRefs.current[3] = el;
                    }}
                    className="relative hidden aspect-video w-[18vw] max-h-[16svh] overflow-hidden rounded-t-[40px] rounded-b-[12px] border border-[#6B7058]/35 will-change-transform xl:block"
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
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#6B7058]/60 px-5 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2F2F2F] transition-colors hover:bg-[#6B7058] hover:text-[#F6EDE2]"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                PROJECT 05 — DRUSHIKA IMPERIAL: Balanced Vertical Rhythm & Airy Editorial Spacing
               ============================================================ */}
            {idx === 4 && (
              <div className="relative my-auto grid items-center gap-8 py-4 sm:py-6 lg:grid-cols-12 lg:gap-10 lg:py-8">
                <div className="order-2 flex flex-col justify-between gap-7 lg:order-1 lg:col-span-5 lg:gap-9">
                  <div
                    ref={(el) => {
                      titleRefs.current[4] = el;
                    }}
                    className="relative z-20 will-change-transform"
                  >
                    <h2 className="font-serif text-[clamp(1.9rem,5.8vw,5.1rem)] font-medium uppercase leading-[0.88] tracking-[-0.02em] text-[#2F2F2F]">
                      IMPERIAL
                    </h2>
                  </div>

                  <div
                    data-editorial-panel
                    ref={(el) => {
                      editorialRefs.current[4] = el;
                    }}
                    className="space-y-5 will-change-transform"
                  >
                    <p className="max-w-md font-sans text-xs leading-[1.75] text-[#2F2F2F]/90 sm:text-[13px] lg:text-sm">
                      {proj.overview}
                    </p>
                    <div className="flex flex-wrap gap-x-5 gap-y-2 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B4F3E]">
                      {proj.amenities.slice(0, 3).map((a) => (
                        <span key={a}>{a}</span>
                      ))}
                    </div>
                    <div className="pt-1">
                      <a
                        href={YOUTUBE_CHANNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#6B4F3E]/60 px-5 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2F2F2F] transition-colors hover:bg-[#6B4F3E] hover:text-[#F6EDE2]"
                      >
                        <span>Explore</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div
                    ref={(el) => {
                      secondaryBoxRefs.current[4] = el;
                    }}
                    className="relative hidden aspect-video w-[21vw] max-h-[20svh] overflow-hidden rounded-t-[48px] rounded-b-[12px] border border-[#6B4F3E]/30 will-change-transform lg:mt-2 lg:block"
                  >
                    <NativeVideoStage
                      video={videoSrc}
                      startOffsetSec={14}
                      ariaLabel={`${proj.officialTitle} entrance plaza`}
                    />
                  </div>
                </div>

                <div className="relative order-1 flex items-center gap-5 lg:order-2 lg:col-span-7">
                  <div
                    data-video-box
                    ref={(el) => {
                      primaryBoxRefs.current[4] = el;
                    }}
                    className="relative aspect-video w-full overflow-hidden rounded-t-[84px] rounded-b-[16px] border border-[#6B4F3E]/30 will-change-transform lg:max-h-[56svh] lg:rounded-t-[140px]"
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
                    className="relative z-20 hidden aspect-[4/5] w-[12vw] max-h-[28svh] shrink-0 overflow-hidden rounded-t-[100px] rounded-b-[14px] border border-[#6B4F3E]/35 will-change-transform xl:block"
                  >
                    <NativeVideoStage
                      video={videoSrc}
                      startOffsetSec={30}
                      ariaLabel={`${proj.officialTitle} lily pond detail`}
                    />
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
