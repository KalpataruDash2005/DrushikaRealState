"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowRight,
  Flower2,
  Landmark,
  Pause,
  Play,
  Route,
  Trees,
} from "lucide-react";
import { PROJECT_VIDEO_MAP } from "@/data/project-videos";

function formatDuration(seconds: number): string {
  const total = Math.max(0, Math.round(seconds));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

const FEATURE_ITEMS = [
  { label: "Gated Communities", Icon: Landmark },
  { label: "Lush Landscapes", Icon: Trees },
  { label: "Lifestyle Amenities", Icon: Flower2 },
  { label: "Prime Connectivity", Icon: Route },
] as const;

export function ConceptCHero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const heroVideo = PROJECT_VIDEO_MAP["dahira-residency"];
  const formattedDuration = formatDuration(heroVideo.durationSec);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      const p = vid.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => setIsPlaying(false));
      }
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="fold-safe-container relative z-20 mx-auto flex w-full max-w-[1120px] flex-col gap-6 px-4 pt-[calc(76px+1.5rem+env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-8 md:pt-[calc(84px+2rem+env(safe-area-inset-top))] md:pb-12 [@media(min-width:1200px)_and_(min-height:640px)_and_(min-aspect-ratio:11/10)]:hidden">
      {/* Editorial Copy Block */}
      <div className="space-y-4">
        <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.24em] text-[#E8D0B2] sm:text-[13px]">
          PLOTTED COMMUNITIES BY DRUSHIKA
        </p>

        <h1 className="font-serif text-[clamp(38px,9vw,54px)] font-normal leading-[1.02] tracking-[-0.015em] text-[#F7F0E5] md:text-[clamp(48px,6vw,72px)]">
          Land, Elevated
          <br />
          by Vision.
        </h1>

        <p className="max-w-[95%] font-sans text-[15px] leading-[1.5] text-[#F7F0E5]/85 sm:text-[17px] md:max-w-xl">
          Thoughtfully planned plotted communities across Indore&apos;s most
          promising locations.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#E8D0B2] px-6 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#26251F] transition-colors hover:bg-[#F7F0E5] sm:w-auto"
          >
            <span>Explore Our Projects</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>

          <Link
            href="/about"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#E8D0B2]/65 bg-transparent px-6 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F7F0E5] transition-colors hover:border-[#F7F0E5] hover:bg-[#F7F0E5]/10 sm:w-auto"
          >
            Discover Drushika
          </Link>
        </div>
      </div>

      {/* Contained Rectangular/Soft-Rounded Architectural Video Showcase Card */}
      <div className="relative w-full overflow-hidden rounded-[18px] border border-[#E8D0B2]/55 bg-[#222719] shadow-lg">
        <div className="relative aspect-video w-full overflow-hidden bg-[#222719]">
          <video
            ref={videoRef}
            src={heroVideo.src}
            poster={heroVideo.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Dahira Residency architectural walkthrough"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="h-full w-full object-cover object-center"
          />

          {/* Subtle bottom scrim for readable walkthrough overlay */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#222719]/90 via-[#222719]/45 to-transparent" />

          <button
            type="button"
            onClick={togglePlayback}
            aria-label={
              isPlaying
                ? "Pause project walkthrough video"
                : "Play project walkthrough video"
            }
            className="absolute bottom-3 left-3 inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#E8D0B2]/55 bg-[#222719]/85 px-3.5 py-2 text-left text-[#F7F0E5] transition-colors hover:bg-[#303821] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D0B2] sm:bottom-4 sm:left-4"
          >
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8D0B2] text-[#26251F]">
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
              )}
            </span>
            <span className="font-sans text-[11px] font-medium tracking-wide text-[#F7F0E5] sm:text-xs">
              Watch Project Walkthrough{" "}
              <span className="text-[#E8D0B2]">({formattedDuration})</span>
            </span>
          </button>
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
              <span className="font-sans text-[11px] font-semibold uppercase leading-snug tracking-[0.12em] text-[#26251F]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
