"use client";

import Link from "next/link";
import { ArrowRight, Flower2, Landmark, Route, Trees } from "lucide-react";
import { PROJECT_VIDEO_MAP } from "@/data/project-videos";

const FEATURE_ITEMS = [
  { label: "Gated Communities", Icon: Landmark },
  { label: "Lush Landscapes", Icon: Trees },
  { label: "Lifestyle Amenities", Icon: Flower2 },
  { label: "Prime Connectivity", Icon: Route },
] as const;

export function ConceptCHero() {
  const heroVideo = PROJECT_VIDEO_MAP["dahira-residency"];

  return (
    <div className="fold-safe-container relative z-20 mx-auto flex w-full max-w-[1120px] flex-col gap-6 px-4 pt-[calc(76px+1.5rem+env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-8 md:pt-[calc(84px+2rem+env(safe-area-inset-top))] md:pb-12 [@media(min-width:1200px)_and_(min-height:640px)_and_(min-aspect-ratio:11/10)]:hidden">
      {/* Editorial Copy Block */}
      <div className="space-y-3.5">
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.23em] text-[#E8D0B2]/85 sm:text-[12px]">
          PLOTTED COMMUNITIES BY DRUSHIKA
        </p>

        <h1 className="font-serif text-[clamp(38px,11.5vw,54px)] font-normal leading-[1.0] tracking-[-0.02em] text-[#F7F0E5] md:text-[clamp(48px,6vw,72px)]">
          Land, Elevated
          <br />
          by Vision.
        </h1>

        <p className="max-w-[95%] pt-0.5 font-sans text-[15px] font-normal leading-[1.5] text-[#F7F0E5]/75 sm:text-[16px] md:max-w-xl">
          Thoughtfully planned plotted communities across Indore&apos;s most
          promising locations.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-col gap-3 pt-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#E8D0B2] px-6 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#26251F] transition-colors hover:bg-[#F7F0E5] sm:w-auto"
          >
            <span>Explore Our Projects</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>

          <Link
            href="/about"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#E8D0B2]/45 bg-transparent px-6 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#F7F0E5]/85 transition-colors hover:border-[#E8D0B2]/80 hover:bg-[#F7F0E5]/10 hover:text-[#F7F0E5] sm:w-auto"
          >
            Discover Drushika
          </Link>
        </div>
      </div>

      {/* Contained Rectangular/Soft-Rounded Architectural Video Showcase Card (Unobstructed) */}
      <div className="relative w-full overflow-hidden rounded-[18px] border border-[#E8D0B2]/55 bg-[#222719] shadow-lg">
        <div className="relative aspect-video w-full overflow-hidden bg-[#222719]">
          <video
            src={heroVideo.src}
            poster={heroVideo.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Dahira Residency architectural walkthrough"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>

      {/* Separate Rounded Ivory/Beige Feature Panel */}
      <div className="rounded-[18px] border border-[#E8D0B2] bg-[#F7F0E5] px-4 py-4 text-[#26251F] sm:px-6 sm:py-5">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {FEATURE_ITEMS.map(({ label, Icon }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center gap-2 text-center"
            >
              <Icon
                className="h-5 w-5 shrink-0 text-[#6B4F3E]"
                strokeWidth={1.6}
              />
              <span className="font-sans text-[10.5px] font-medium uppercase leading-snug tracking-[0.14em] text-[#26251F]/90 sm:text-[11px]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
