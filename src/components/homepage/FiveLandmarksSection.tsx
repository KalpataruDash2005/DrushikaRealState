"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ALL_PROJECTS } from "@/data/projects";
import { PROJECT_VIDEO_MAP } from "@/data/project-videos";
import { NativeVideoStage } from "./NativeVideoStage";
import { ConceptCFiveProjects } from "./ConceptCFiveProjects";
import { ProjectSlug } from "@/types";

gsap.registerPlugin(ScrollTrigger);

interface LandmarkVisualSpec {
  slug: ProjectSlug;
  displayLabel: string;
  heightClass: string;
  startOffsetSec: number;
  objectPosition: string;
  scrimClass: string;
}

const LANDMARK_SPECS: LandmarkVisualSpec[] = [
  {
    slug: "ayodhyapuram",
    displayLabel: "AYODHYAPURAM",
    heightClass: "h-[240px] sm:h-[330px] lg:h-[370px]",
    startOffsetSec: 4,
    objectPosition: "50% 35%",
    scrimClass: "from-[#5A4836]/95 via-[#5A4836]/60 to-transparent",
  },
  {
    slug: "vrindavan",
    displayLabel: "VRINDAVAN",
    heightClass: "h-[255px] sm:h-[345px] lg:h-[390px]",
    startOffsetSec: 14,
    objectPosition: "50% 45%",
    scrimClass: "from-[#444A30]/95 via-[#444A30]/60 to-transparent",
  },
  {
    slug: "dahira-residency",
    displayLabel: "DAHIRA\nRESIDENCY",
    heightClass: "h-[275px] sm:h-[385px] lg:h-[455px]",
    startOffsetSec: 16,
    objectPosition: "50% 45%",
    scrimClass: "from-[#55442D]/95 via-[#55442D]/60 to-transparent",
  },
  {
    slug: "drushika-premium",
    displayLabel: "DRUSHIKA\nPREMIUM",
    heightClass: "h-[265px] sm:h-[365px] lg:h-[425px]",
    startOffsetSec: 20,
    objectPosition: "50% 40%",
    scrimClass: "from-[#353324]/95 via-[#353324]/60 to-transparent",
  },
  {
    slug: "drushika-imperial",
    displayLabel: "DRUSHIKA\nIMPERIAL",
    heightClass: "h-[245px] sm:h-[335px] lg:h-[375px]",
    startOffsetSec: 10,
    objectPosition: "50% 45%",
    scrimClass: "from-[#584730]/95 via-[#584730]/60 to-transparent",
  },
];

export function FiveLandmarksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const inner = innerRef.current;
    if (!section || !inner) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1200px) and (min-height: 640px) and (min-aspect-ratio: 11/10)",
        () => {
          const validCards = cardRefs.current.filter(Boolean);
          if (validCards.length > 0) {
            gsap.fromTo(
              validCards,
              { y: 24, opacity: 1 },
              {
                y: 0,
                opacity: 1,
                stagger: 0.08,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top 88%",
                  end: "top 24%",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              }
            );
          }

          const contactEl = document.getElementById("contact");
          if (contactEl) {
            gsap.fromTo(
              inner,
              { scale: 1, opacity: 1 },
              {
                scale: 0.98,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: contactEl,
                  start: "top bottom",
                  end: "top top",
                  scrub: true,
                },
              }
            );
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <ConceptCFiveProjects />
      <section
        id="five-landmarks"
        ref={sectionRef}
        aria-label="Five Landmarks. One Vision."
        className="fold-safe-container relative z-[16] hidden min-h-[100svh] w-full flex-col overflow-x-clip border-t border-[#D1B89F]/55 bg-[#F6EDE2] px-5 pt-12 pb-16 text-[#2F2F2F] sm:px-10 sm:pt-14 sm:pb-16 lg:px-12 lg:pt-14 lg:pb-14 [@media(min-width:1200px)_and_(min-height:640px)_and_(min-aspect-ratio:11/10)]:sticky [@media(min-width:1200px)_and_(min-height:640px)_and_(min-aspect-ratio:11/10)]:top-0 [@media(min-width:1200px)_and_(min-height:640px)_and_(min-aspect-ratio:11/10)]:flex"
      >
      <div
        ref={innerRef}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 origin-top flex-col will-change-transform"
      >
        {/* Top Editorial Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.28em] text-[#4D593D]">
              Our Projects
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.35rem,4.5vw,4rem)] font-normal leading-[1.0] tracking-[-0.015em] text-[#1C1C17]">
              Five Landmarks.
              <br />
              One Vision.
            </h2>
          </div>

          <p className="max-w-[260px] font-sans text-xs leading-[1.65] text-[#25251F] sm:text-[13px]">
            A portfolio of thoughtfully planned plotted communities, each with
            its own character and purpose.
          </p>
        </div>

        {/* Five Slim, Tall Staggered Vertical Oval Capsules — Vertically Centered */}
        <div className="my-auto flex w-full items-center justify-center py-4 lg:py-6">
          <div className="mx-auto grid w-full max-w-[1140px] grid-cols-1 items-end gap-5 min-[375px]:grid-cols-2 min-[375px]:gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5 lg:gap-6">
          {LANDMARK_SPECS.map((spec, idx) => {
            const project = ALL_PROJECTS.find((p) => p.slug === spec.slug);
            const videoSrc = PROJECT_VIDEO_MAP[spec.slug];
            if (!project || !videoSrc) return null;

            return (
              <Link
                key={spec.slug}
                href={`/projects/${project.slug}`}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                aria-label={`Explore ${project.officialTitle}`}
                className={`group relative mx-auto block w-full max-w-[230px] overflow-hidden rounded-[999px] bg-[#2F2F2F] will-change-transform min-[375px]:max-w-[205px] ${spec.heightClass} ${
                  idx === 4 ? "min-[375px]:col-span-2 min-[375px]:justify-self-center sm:col-span-1" : ""
                }`}
              >
                <NativeVideoStage
                  video={videoSrc}
                  startOffsetSec={spec.startOffsetSec}
                  objectPosition={spec.objectPosition}
                  ariaLabel={`${project.officialTitle} landmark video preview`}
                  className="transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Bottom Earthy Scrim & Centered Landmark Title */}
                <div
                  className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[36%] flex-col items-center justify-end bg-gradient-to-t px-3 pb-6 text-center ${spec.scrimClass}`}
                >
                  <span className="whitespace-pre-line font-serif text-[13px] font-normal uppercase leading-[1.15] tracking-[0.12em] text-[#F6EDE2] sm:text-sm">
                    {spec.displayLabel}
                  </span>
                  <span className="mt-2 block h-[1px] w-5 bg-[#F6EDE2]/65 transition-all duration-300 group-hover:w-9 group-hover:bg-[#FFFFFF]" />
                </div>
              </Link>
            );
          })}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
