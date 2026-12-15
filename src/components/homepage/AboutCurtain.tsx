"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { COMPANY_INFO } from "@/lib/project-config";
import { PROJECT_VIDEO_MAP } from "@/data/project-videos";
import { NativeVideoStage } from "./NativeVideoStage";

gsap.registerPlugin(ScrollTrigger);

export function AboutCurtain() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const supportRef = useRef<HTMLDivElement | null>(null);
  const pillarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dividerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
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

          // Continuous scroll-driven editorial timeline for headline & supporting copy
          const topTl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "top 30%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          if (eyebrowRef.current) {
            topTl.fromTo(
              eyebrowRef.current,
              { x: isDesktop ? -40 : -16, opacity: 0.4 },
              { x: 0, opacity: 1, duration: 0.35, ease: "none" },
              0
            );
          }

          if (headingRef.current) {
            topTl.fromTo(
              headingRef.current,
              {
                x: isDesktop ? -64 : -22,
                clipPath: "inset(0 18% 0 0)",
                opacity: 0.4,
              },
              {
                x: 0,
                clipPath: "inset(0 0% 0 0)",
                opacity: 1,
                duration: 0.75,
                ease: "none",
              },
              0.05
            );
          }

          if (supportRef.current) {
            topTl.fromTo(
              supportRef.current,
              { x: isDesktop ? 64 : 22, opacity: 0.35 },
              { x: 0, opacity: 1, duration: 0.75, ease: "none" },
              0.12
            );
          }

          // Continuous staggered scroll-driven choreography for the 4 info blocks
          const pillarsTl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: "top 65%",
              end: "top 20%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          pillarRefs.current.forEach((pillar, idx) => {
            if (!pillar) return;
            const offsetStart = idx * 0.14;
            const xDir = idx % 2 === 0 ? -24 : 24;
            pillarsTl.fromTo(
              pillar,
              {
                y: 36 + idx * 8,
                x: isDesktop ? xDir : 0,
                opacity: 0.15,
              },
              {
                y: 0,
                x: 0,
                opacity: 1,
                duration: 0.48,
                ease: "none",
              },
              offsetStart
            );

            const divEl = dividerRefs.current[idx];
            if (divEl) {
              pillarsTl.fromTo(
                divEl,
                { scaleX: 0, transformOrigin: "left center" },
                { scaleX: 1, duration: 0.4, ease: "none" },
                offsetStart + 0.06
              );
            }
          });
        }
      );

      if (marqueeTrackRef.current) {
        gsap.to(marqueeTrackRef.current, {
          xPercent: -50,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Drushika Real Estate"
      className="relative z-20 overflow-hidden border-t border-[#D1B89F] bg-[#F6EDE2] text-[#2F2F2F] shadow-[0_-24px_60px_rgba(47,47,47,0.12)]"
    >
      <div className="mx-auto max-w-[1600px] px-5 pt-16 pb-20 sm:px-10 sm:pt-20 sm:pb-24 lg:px-12 lg:pt-24 lg:pb-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <p
              ref={eyebrowRef}
              className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#6B7058] will-change-transform sm:text-xs"
            >
              Indore · Super Corridor &amp; Sanwer Road
            </p>
            <h2
              ref={headingRef}
              className="mt-4 font-serif text-[clamp(1.85rem,4.6vw,4.35rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#2F2F2F] will-change-transform"
            >
              Thoughtfully planned plotted townships, experienced as one
              continuous journey.
            </h2>
          </div>

          <div ref={supportRef} className="lg:col-span-4 will-change-transform">
            <p className="font-sans text-sm leading-[1.68] text-[#2F2F2F]/80 sm:text-[15px]">
              {COMPANY_INFO.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-t border-[#D1B89F] pt-5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B4F3E]">
              <span>800–2000 Sq Ft Plots</span>
              <span>RERA Registered</span>
            </div>
          </div>
        </div>

        {/* Four Staggered Scroll-Driven Architectural Pillars */}
        <div className="mt-16 grid gap-10 pt-2 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {COMPANY_INFO.verifiedHighlights.map((item, idx) => (
            <div
              key={item.title}
              ref={(node) => {
                pillarRefs.current[idx] = node;
              }}
              className="space-y-3 will-change-transform"
            >
              <div
                ref={(node) => {
                  dividerRefs.current[idx] = node;
                }}
                className="h-[1px] w-full bg-[#D1B89F]"
              />
              <span className="block pt-2 font-sans text-[11px] font-semibold tracking-[0.22em] text-[#6B7058]">
                0{idx + 1}
              </span>
              <h3 className="font-serif text-[1.65rem] font-medium leading-[1.18] text-[#6B4F3E]">
                {item.title}
              </h3>
              <p className="font-sans text-sm leading-[1.65] text-[#2F2F2F]/80">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Statement & Marquee Band with Ambient Drushika Imperial Aerial Layer */}
      <div className="relative overflow-hidden border-y border-[#D1B89F] bg-[#6B7058] text-[#F6EDE2]">
        <div className="pointer-events-none absolute inset-0 opacity-25 mix-blend-luminosity">
          <NativeVideoStage
            video={PROJECT_VIDEO_MAP["drushika-imperial"]}
            startOffsetSec={8}
            ariaLabel="Drushika Imperial aerial plotted avenues ambient background"
          />
        </div>

        <div className="relative z-10 mx-auto flex max-w-[1600px] flex-col gap-3 border-b border-[#F6EDE2]/20 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D1B89F]">
            Our Approach
          </span>
          <p className="font-serif text-2xl italic tracking-tight text-[#FFFFFF] sm:text-3xl">
            Plotted Living, Elevated.
          </p>
          <span className="max-w-xs font-sans text-xs leading-relaxed text-[#F6EDE2]/85 sm:text-right">
            Spaces that blend thoughtful planning, open landscapes, and a lasting sense of belonging.
          </span>
        </div>

        <div className="relative z-10 overflow-hidden py-4">
          <div
            ref={marqueeTrackRef}
            className="flex w-max items-center gap-10 whitespace-nowrap font-serif text-xl uppercase tracking-[0.18em] text-[#F6EDE2] sm:text-2xl lg:text-[1.75rem]"
          >
            <span>Chapter 01 · Drushika Ayodhyapuram</span>
            <span className="text-[#D1B89F]">·</span>
            <span>Chapter 02 · Drushika Vrindavan</span>
            <span className="text-[#D1B89F]">·</span>
            <span>Chapter 03 · Dahira Residency</span>
            <span className="text-[#D1B89F]">·</span>
            <span>Chapter 04 · Drushika Premium</span>
            <span className="text-[#D1B89F]">·</span>
            <span>Chapter 05 · Drushika Imperial</span>
            <span className="text-[#D1B89F]">·</span>
            <span>Chapter 01 · Drushika Ayodhyapuram</span>
            <span className="text-[#D1B89F]">·</span>
            <span>Chapter 02 · Drushika Vrindavan</span>
            <span className="text-[#D1B89F]">·</span>
            <span>Chapter 03 · Dahira Residency</span>
          </div>
        </div>
      </div>
    </section>
  );
}
