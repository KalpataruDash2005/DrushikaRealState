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
              start: "top 85%",
              end: "top 18%",
              scrub: 0.45,
            },
          });

          if (eyebrowRef.current) {
            topTl.fromTo(
              eyebrowRef.current,
              { x: isDesktop ? -40 : -16, opacity: 0.15 },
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
                opacity: 0.25,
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
              { x: isDesktop ? 64 : 22, opacity: 0.15 },
              { x: 0, opacity: 1, duration: 0.75, ease: "none" },
              0.12
            );
          }

          // Continuous staggered scroll-driven choreography for the 4 info blocks
          const pillarsTl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: "top 48%",
              end: "bottom 72%",
              scrub: 0.45,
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
            scrub: 0.6,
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
      className="relative z-20 overflow-hidden border-t border-[#D8C4A5]/70 bg-[#EDE6D6] text-[#34352F] shadow-[0_-24px_60px_rgba(20,16,12,0.22)]"
    >
      <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-10 sm:py-32 lg:py-40">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p
              ref={eyebrowRef}
              className="font-sans text-xs font-semibold uppercase tracking-[0.26em] text-[#657451] will-change-transform"
            >
              Indore · Super Corridor &amp; Sanwer Road
            </p>
            <h2
              ref={headingRef}
              className="mt-5 font-serif text-[clamp(2.25rem,4.8vw,4.5rem)] font-normal leading-[1.06] tracking-tight text-[#34352F] will-change-transform"
            >
              Thoughtfully planned plotted townships, experienced as one
              continuous journey.
            </h2>
          </div>

          <div ref={supportRef} className="lg:col-span-4 will-change-transform">
            <p className="font-sans text-base leading-relaxed text-[#34352F]/80">
              {COMPANY_INFO.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-t border-[#D8C4A5] pt-5 font-sans text-xs uppercase tracking-[0.2em] text-[#657451]">
              <span>800–2000 Sq Ft Plots</span>
              <span>RERA Registered</span>
            </div>
          </div>
        </div>

        {/* Four Staggered Scroll-Driven Architectural Pillars */}
        <div className="mt-16 grid gap-10 pt-4 sm:grid-cols-2 lg:grid-cols-4">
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
                className="h-[1px] w-full bg-[#D8C4A5]"
              />
              <span className="block pt-2 font-sans text-xs font-semibold tracking-[0.22em] text-[#657451]">
                0{idx + 1}
              </span>
              <h3 className="font-serif text-2xl font-medium text-[#34352F]">
                {item.title}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-[#34352F]/75">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Horizontal Editorial Marquee leading into Chapter 01 */}
      <div className="overflow-hidden border-y border-[#D8C4A5]/70 bg-[#F8F5EC] py-5">
        <div
          ref={marqueeTrackRef}
          className="flex w-max items-center gap-10 whitespace-nowrap font-serif text-2xl uppercase tracking-[0.18em] text-[#34352F]/85 sm:text-3xl"
        >
          <span>Chapter 01 · Drushika Imperial</span>
          <span className="text-[#657451]">·</span>
          <span>Chapter 02 · Drushika Ayodhyapuram</span>
          <span className="text-[#657451]">·</span>
          <span>Chapter 03 · Drushika Vrindavan</span>
          <span className="text-[#657451]">·</span>
          <span>Chapter 04 · Drushika Premium</span>
          <span className="text-[#657451]">·</span>
          <span>Chapter 05 · Dahira Residency</span>
          <span className="text-[#657451]">·</span>
          <span>Chapter 01 · Drushika Imperial</span>
          <span className="text-[#657451]">·</span>
          <span>Chapter 02 · Drushika Ayodhyapuram</span>
          <span className="text-[#657451]">·</span>
          <span>Chapter 03 · Drushika Vrindavan</span>
        </div>
      </div>
    </section>
  );
}
