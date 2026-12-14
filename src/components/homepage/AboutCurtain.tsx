"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { COMPANY_INFO } from "@/lib/project-config";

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
      className="relative z-20 overflow-hidden border-t border-[#B68B68]/45 bg-[#ECE6D8] text-[#25251F] shadow-[0_-24px_60px_rgba(37,37,31,0.18)]"
    >
      <div className="mx-auto max-w-[1600px] px-5 pt-16 pb-20 sm:px-10 sm:pt-20 sm:pb-24 lg:px-12 lg:pt-24 lg:pb-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <p
              ref={eyebrowRef}
              className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#4D593D] will-change-transform sm:text-xs"
            >
              Indore · Super Corridor &amp; Sanwer Road
            </p>
            <h2
              ref={headingRef}
              className="mt-4 font-serif text-[clamp(2.2rem,4.6vw,4.35rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#25251F] will-change-transform"
            >
              Thoughtfully planned plotted townships, experienced as one
              continuous journey.
            </h2>
          </div>

          <div ref={supportRef} className="lg:col-span-4 will-change-transform">
            <p className="font-sans text-sm leading-[1.68] text-[#25251F]/80 sm:text-[15px]">
              {COMPANY_INFO.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-t border-[#B68B68]/50 pt-5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4D593D]">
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
                className="h-[1px] w-full bg-[#B68B68]/55"
              />
              <span className="block pt-2 font-sans text-[11px] font-semibold tracking-[0.22em] text-[#626D4B]">
                0{idx + 1}
              </span>
              <h3 className="font-serif text-[1.65rem] font-medium leading-[1.18] text-[#25251F]">
                {item.title}
              </h3>
              <p className="font-sans text-sm leading-[1.65] text-[#25251F]/75">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Horizontal Editorial Marquee leading into Chapter 01 */}
      <div className="overflow-hidden border-y border-[#B68B68]/40 bg-[#F4F0E5] py-5">
        <div
          ref={marqueeTrackRef}
          className="flex w-max items-center gap-10 whitespace-nowrap font-serif text-xl uppercase tracking-[0.18em] text-[#25251F]/90 sm:text-2xl lg:text-[1.75rem]"
        >
          <span>Chapter 01 · Drushika Ayodhyapuram</span>
          <span className="text-[#626D4B]">·</span>
          <span>Chapter 02 · Drushika Vrindavan</span>
          <span className="text-[#626D4B]">·</span>
          <span>Chapter 03 · Dahira Residency</span>
          <span className="text-[#626D4B]">·</span>
          <span>Chapter 04 · Drushika Premium</span>
          <span className="text-[#626D4B]">·</span>
          <span>Chapter 05 · Drushika Imperial</span>
          <span className="text-[#626D4B]">·</span>
          <span>Chapter 01 · Drushika Ayodhyapuram</span>
          <span className="text-[#626D4B]">·</span>
          <span>Chapter 02 · Drushika Vrindavan</span>
          <span className="text-[#626D4B]">·</span>
          <span>Chapter 03 · Dahira Residency</span>
        </div>
      </div>
    </section>
  );
}
