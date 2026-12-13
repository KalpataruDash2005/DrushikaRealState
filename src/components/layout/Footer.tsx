"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ALL_PROJECTS } from "@/data/projects";
import { COMPANY_INFO } from "@/lib/project-config";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const topDividerRef = useRef<HTMLDivElement | null>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);
  const navLinkRefs = useRef<(HTMLLIElement | null)[]>([]);
  const brandMainRef = useRef<HTMLSpanElement | null>(null);
  const brandSubRef = useRef<HTMLSpanElement | null>(null);
  const bottomBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = footerRef.current;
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

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              end: "bottom bottom",
              scrub: 0.45,
            },
          });

          // 1. Olive footer container settles smoothly
          tl.fromTo(
            el,
            { y: isDesktop ? 32 : 16 },
            { y: 0, duration: 0.4, ease: "none" },
            0
          );

          // 2. Top dark-olive divider draws across
          if (topDividerRef.current) {
            tl.fromTo(
              topDividerRef.current,
              { scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: 0.45, ease: "none" },
              0.04
            );
          }

          // 3. Supporting columns enter from distinct directions
          colRefs.current.forEach((col, idx) => {
            if (!col) return;
            const xOffset = idx === 0 ? -36 : idx === 3 ? 36 : 0;
            const yOffset = idx === 1 || idx === 2 ? 28 : 16;
            tl.fromTo(
              col,
              {
                x: isDesktop ? xOffset : 0,
                y: yOffset,
                opacity: 0.15,
              },
              {
                x: 0,
                y: 0,
                opacity: 1,
                duration: 0.45,
                ease: "none",
              },
              0.08 + idx * 0.06
            );
          });

          // 4. Staggered navigation & project links
          const validLinks = navLinkRefs.current.filter(Boolean);
          if (validLinks.length > 0) {
            tl.fromTo(
              validLinks,
              { x: -16, opacity: 0.2 },
              {
                x: 0,
                opacity: 1,
                duration: 0.35,
                stagger: 0.03,
                ease: "none",
              },
              0.16
            );
          }

          // 5. Enormous DRUSHIKA brand mark progressive masked reveal
          if (brandMainRef.current) {
            tl.fromTo(
              brandMainRef.current,
              { yPercent: 95, opacity: 0.15 },
              { yPercent: 0, opacity: 1, duration: 0.55, ease: "none" },
              0.32
            );
          }

          // 6. REAL ESTATE subtitle appears immediately beneath DRUSHIKA
          if (brandSubRef.current) {
            tl.fromTo(
              brandSubRef.current,
              { y: 18, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.4, ease: "none" },
              0.55
            );
          }

          // 7. Bottom copyright settles cleanly
          if (bottomBarRef.current) {
            tl.fromTo(
              bottomBarRef.current,
              { y: 14, opacity: 0.2 },
              { y: 0, opacity: 1, duration: 0.35, ease: "none" },
              0.62
            );
          }
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  let linkCounter = 0;

  return (
    <footer
      ref={footerRef}
      aria-label="Drushika Real Estate footer"
      className="relative overflow-hidden bg-[#626D4B] text-[#F4F0E5]"
    >
      {/* Subtle top dark-olive architectural divider */}
      <div
        ref={topDividerRef}
        className="h-[1px] w-full bg-[#4D593D]"
      />

      <div className="mx-auto max-w-[1600px] px-6 pt-20 pb-10 sm:px-14 sm:pt-28 sm:pb-12">
        {/* Supporting Verified Information Columns (Visually Secondary to DRUSHIKA) */}
        <div className="grid gap-12 border-b border-[#4D593D] pb-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:pb-20">
          {/* Column 1: Company Identity */}
          <div
            ref={(el) => {
              colRefs.current[0] = el;
            }}
            className="lg:col-span-4 will-change-transform"
          >
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.26em] text-[#1E2215]">
              Identity
            </p>
            <p className="mt-4 max-w-sm font-sans text-sm font-medium leading-relaxed text-[#F4F0E5]">
              {COMPANY_INFO.summary}
            </p>
            <p className="mt-5 font-sans text-xs font-semibold tracking-[0.12em] text-[#1E2215]">
              GSTIN: {COMPANY_INFO.gstin}
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div
            ref={(el) => {
              colRefs.current[1] = el;
            }}
            className="lg:col-span-2 will-change-transform"
          >
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.26em] text-[#1E2215]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 font-sans text-sm font-medium text-[#F4F0E5]">
              {[
                { label: "Entrance", href: "/#hero" },
                { label: "About Drushika", href: "/#about" },
                { label: "Enquire", href: "/#contact" },
              ].map((item) => {
                const idx = linkCounter++;
                return (
                  <li
                    key={item.label}
                    ref={(el) => {
                      navLinkRefs.current[idx] = el;
                    }}
                  >
                    <Link
                      href={item.href}
                      className="inline-block transition-colors hover:text-[#FFFFFF]"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Plotted Townships */}
          <div
            ref={(el) => {
              colRefs.current[2] = el;
            }}
            className="lg:col-span-3 will-change-transform"
          >
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.26em] text-[#1E2215]">
              Plotted Townships
            </p>
            <ul className="mt-4 space-y-2.5 font-sans text-sm font-medium text-[#F4F0E5]">
              {ALL_PROJECTS.map((proj) => {
                const idx = linkCounter++;
                return (
                  <li
                    key={proj.slug}
                    ref={(el) => {
                      navLinkRefs.current[idx] = el;
                    }}
                  >
                    <Link
                      href={`/projects/${proj.slug}`}
                      className="group block transition-colors hover:text-[#FFFFFF]"
                    >
                      <span className="block">{proj.name}</span>
                      <span className="block text-[11px] font-medium text-[#1E2215] transition-colors group-hover:text-[#F4F0E5]">
                        {proj.location}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4: Contact Office */}
          <div
            ref={(el) => {
              colRefs.current[3] = el;
            }}
            className="lg:col-span-3 will-change-transform"
          >
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.26em] text-[#1E2215]">
              Contact Office
            </p>
            <ul className="mt-4 space-y-3 font-sans text-sm font-medium leading-relaxed text-[#F4F0E5]">
              <li>{COMPANY_INFO.address}</li>
              <li className="font-semibold text-[#FFFFFF]">
                {COMPANY_INFO.phones.join(" · ")}
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="underline decoration-[#1E2215]/70 underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:decoration-[#FFFFFF]"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Dominant Architectural Brand Typography */}
        <div className="pt-12 pb-10 sm:pt-16 sm:pb-14">
          <div className="overflow-hidden">
            <span
              ref={brandMainRef}
              className="block font-serif text-[clamp(3.25rem,15.2vw,14.5rem)] font-normal uppercase leading-[0.86] tracking-[-0.02em] text-[#FFFFFF] will-change-transform"
            >
              DRUSHIKA
            </span>
          </div>
          <span
            ref={brandSubRef}
            className="mt-3 block font-sans text-[clamp(0.75rem,1.35vw,1.05rem)] font-medium uppercase tracking-[0.44em] text-[#F4F0E5] sm:mt-4 sm:pl-1.5 will-change-transform"
          >
            REAL ESTATE
          </span>
        </div>

        {/* Bottom Copyright Row */}
        <div
          ref={bottomBarRef}
          className="flex flex-col items-start justify-between gap-3 border-t border-[#4D593D] pt-6 font-sans text-xs font-medium tracking-wide text-[#1E2215] sm:flex-row sm:items-center"
        >
          <p>&copy; 2026 Drushika Real Estate. All rights reserved.</p>
          <p>Super Corridor, Indore · Residential Plotted Developments</p>
        </div>
      </div>
    </footer>
  );
}
