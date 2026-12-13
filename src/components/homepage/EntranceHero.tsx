"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowRight } from "lucide-react";

export function EntranceHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const locationRef = useRef<HTMLParagraphElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLSpanElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const actionsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.25 });
      tl.fromTo(
        locationRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }
      )
        .fromTo(
          line1Ref.current,
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, ease: "power4.out" },
          "-=0.4"
        )
        .fromTo(
          line2Ref.current,
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, ease: "power4.out" },
          "-=0.6"
        )
        .fromTo(
          descRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          actionsRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" },
          "-=0.45"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Drushika Real Estate grand entrance"
      className="sticky top-0 z-0 h-[100svh] w-full overflow-hidden bg-[#25211B]"
    >
      {/* Approved full-bleed hero image inside an absolute positioning wrapper (valid fill parent) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/drushika-entrance-wide-2k.webp"
          alt="Drushika Real Estate golden-hour architectural entrance gate with peacock feather sculpture and Radha-Krishna artwork"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-[56%_center] sm:object-center"
        />
      </div>

      {/* Subtle ~13% dark cinematic overlay — preserves golden-hour lighting & sharpness */}
      <div className="pointer-events-none absolute inset-0 z-[5] bg-black/[0.13]" />

      {/* Subtle localized gradient behind left-side text only */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-full bg-gradient-to-r from-[#1D1914]/62 via-[#1D1914]/22 to-transparent md:w-[58%]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-[#1D1914]/28 to-transparent" />

      {/* Editorial Content in Lower-Left Negative Space */}
      <div className="relative z-20 mx-auto flex h-full max-w-[1600px] items-end justify-between px-5 pb-10 sm:px-10 sm:pb-14">
        <div className="max-w-2xl">
          <p
            ref={locationRef}
            className="font-sans text-xs font-medium uppercase tracking-[0.26em] text-[#FAE7C4] drop-shadow-[0_1px_5px_rgba(0,0,0,0.55)] sm:text-[13px]"
          >
            Super Corridor · Indore
          </p>

          <h1 className="mt-3 font-serif text-[clamp(2.6rem,5.4vw,4.75rem)] font-medium uppercase leading-[0.94] tracking-[0.02em] drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]">
            <span className="block overflow-hidden">
              <span ref={line1Ref} className="block text-[#F3D69F]">
                Drushika
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                ref={line2Ref}
                className="block font-normal tracking-[0.05em] text-[#FFFBF4]"
              >
                Real Estate
              </span>
            </span>
          </h1>

          <p
            ref={descRef}
            className="mt-4 max-w-md font-sans text-[15px] font-normal leading-relaxed text-[#FCF5EA] drop-shadow-[0_1px_8px_rgba(0,0,0,0.5)] sm:text-[17px]"
          >
            Five plotted townships shaped by heritage, greenery, and open skies.
          </p>

          <div
            ref={actionsRef}
            className="mt-7 flex flex-wrap items-center gap-7"
          >
            <a
              href="#chapter-01"
              className="group inline-flex items-center gap-3 rounded-full border border-[#F3D69F]/95 bg-transparent px-6 py-3 font-sans text-xs font-medium uppercase tracking-[0.22em] text-[#F6DFB0] transition-all duration-300 hover:border-[#FFFBF4] hover:bg-[#F3D69F]/15 hover:text-[#FFFBF4]"
            >
              <span>Begin Film</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="border-b border-[#FCF5EA]/80 pb-1 font-sans text-xs font-medium uppercase tracking-[0.22em] text-[#FCF5EA] transition-colors hover:border-[#F3D69F] hover:text-[#F3D69F]"
            >
              Enquire
            </a>
          </div>
        </div>

        {/* Quiet Bottom-Right Scroll Indicator */}
        <a
          href="#about"
          aria-label="Scroll to explore chapters"
          className="hidden items-center gap-2.5 pb-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[#FCF5EA] drop-shadow-[0_1px_5px_rgba(0,0,0,0.5)] transition-colors hover:text-[#F3D69F] sm:inline-flex"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
