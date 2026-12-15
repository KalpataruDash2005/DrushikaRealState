"use client";

import Image from "next/image";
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
              start: "top 90%",
              end: "top 35%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          // 1. Top dark-olive divider draws across
          if (topDividerRef.current) {
            tl.fromTo(
              topDividerRef.current,
              { scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: 0.45, ease: "none" },
              0
            );
          }

          // 2. Supporting columns settle cleanly as footer enters
          colRefs.current.forEach((col, idx) => {
            if (!col) return;
            const yOffset = isDesktop ? 22 : 14;
            tl.fromTo(
              col,
              {
                y: yOffset,
                opacity: 0.35,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                ease: "none",
              },
              0.05 + idx * 0.06
            );
          });

          // 3. Staggered navigation & project links
          const validLinks = navLinkRefs.current.filter(Boolean);
          if (validLinks.length > 0) {
            tl.fromTo(
              validLinks,
              { x: -12, opacity: 0.4 },
              {
                x: 0,
                opacity: 1,
                duration: 0.4,
                stagger: 0.03,
                ease: "none",
              },
              0.12
            );
          }

          // 4. Dynamic scroll-linked DRUSHIKA wordmark stretch (clamped at 1:1 natural proportion)
          if (brandMainRef.current) {
            gsap.fromTo(
              brandMainRef.current,
              {
                scaleX: isDesktop ? 0.68 : 0.78,
                scaleY: 0.88,
                opacity: 0.85,
                transformOrigin: "left bottom",
              },
              {
                scaleX: 1,
                scaleY: 1,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top 85%",
                  end: "bottom bottom",
                  scrub: true,
                },
              }
            );
          }

          // 5. REAL ESTATE subtitle & bottom copyright track with footer entry
          if (brandSubRef.current) {
            gsap.fromTo(
              brandSubRef.current,
              { y: 12, opacity: 0.5 },
              {
                y: 0,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top 65%",
                  end: "bottom bottom",
                  scrub: true,
                },
              }
            );
          }

          if (bottomBarRef.current) {
            gsap.fromTo(
              bottomBarRef.current,
              { y: 10, opacity: 0.6 },
              {
                y: 0,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top 60%",
                  end: "bottom bottom",
                  scrub: true,
                },
              }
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
      className="relative z-30 flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#6B7058] text-[#F6EDE2] shadow-[0_-18px_45px_rgba(47,47,47,0.16)] lg:min-h-[108vh]"
    >
      {/* Subtle top sand architectural divider */}
      <div
        ref={topDividerRef}
        className="h-[1px] w-full bg-[#D1B89F]/50"
      />

      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-between px-5 pt-20 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:px-10 sm:pt-28 sm:pb-14 lg:px-12">
        {/* Supporting Verified Information Columns (Visually Secondary to DRUSHIKA) */}
        <div className="grid gap-12 border-b border-[#D1B89F]/40 pb-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:pb-20">
          {/* Column 1: Company Identity */}
          <div
            ref={(el) => {
              colRefs.current[0] = el;
            }}
            className="lg:col-span-4 will-change-transform"
          >
            <div className="flex items-center gap-3.5">
              <Image
                src="/images/drushika-logo.webp"
                alt="Drushika Real Estate emblem"
                width={56}
                height={56}
                className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14"
              />
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F6EDE2]/80">
                Identity
              </p>
            </div>
            <p className="mt-4 max-w-sm font-sans text-sm font-normal leading-[1.65] text-[#F6EDE2]">
              {COMPANY_INFO.summary}
            </p>
            <p className="mt-5 font-sans text-xs font-medium tracking-[0.12em] text-[#F6EDE2]/85">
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
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F6EDE2]/80">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 font-sans text-sm font-medium text-[#F6EDE2]">
              {[
                { label: "Home", href: "/" },
                { label: "Projects", href: "/projects" },
                { label: "About Drushika", href: "/about" },
                { label: "Gallery", href: "/gallery" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/contact" },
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
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F6EDE2]/80">
              Plotted Townships
            </p>
            <ul className="mt-4 space-y-2.5 font-sans text-sm font-medium text-[#F6EDE2]">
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
                      <span className="block text-[11px] font-normal text-[#F6EDE2]/80 transition-colors group-hover:text-[#F6EDE2]">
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
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F6EDE2]/80">
              Contact Office
            </p>
            <ul className="mt-4 space-y-3 font-sans text-sm font-normal leading-[1.65] text-[#F6EDE2]">
              <li>{COMPANY_INFO.address}</li>
              <li className="font-semibold text-[#FFFFFF]">
                {COMPANY_INFO.phones.join(" · ")}
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="underline decoration-[#F6EDE2]/60 underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:decoration-[#FFFFFF]"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-4 pt-1 text-xs font-semibold uppercase tracking-[0.18em]">
                <a
                  href={COMPANY_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#F6EDE2]/60 underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:decoration-[#FFFFFF]"
                >
                  Facebook
                </a>
                <span className="text-[#F6EDE2]/50">·</span>
                <a
                  href={COMPANY_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#F6EDE2]/60 underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:decoration-[#FFFFFF]"
                >
                  Instagram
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
              className="block origin-bottom-left font-serif text-[clamp(2.25rem,12.5vw,13.2rem)] font-normal uppercase leading-[0.88] tracking-[-0.02em] text-[#FFFFFF] will-change-transform"
            >
              DRUSHIKA
            </span>
          </div>
          <span
            ref={brandSubRef}
            className="mt-3 block font-sans text-[clamp(0.75rem,1.35vw,1.05rem)] font-medium uppercase tracking-[0.44em] text-[#F6EDE2] sm:mt-4 sm:pl-1.5 will-change-transform"
          >
            REAL ESTATE
          </span>
        </div>

        {/* Bottom Copyright Row */}
        <div
          ref={bottomBarRef}
          className="flex flex-col items-start justify-between gap-3 border-t border-[#D1B89F]/40 pt-6 font-sans text-xs font-medium tracking-wide text-[#F6EDE2]/85 sm:flex-row sm:items-center"
        >
          <p>&copy; 2026 Drushika Real Estate. All rights reserved.</p>
          <p>Super Corridor, Indore · Residential Plotted Developments</p>
        </div>
      </div>
    </footer>
  );
}
