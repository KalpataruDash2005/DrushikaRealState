"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_PROJECTS } from "@/data/projects";
import { PROJECT_VIDEO_MAP } from "@/data/project-videos";

export function ConceptCFiveProjects() {
  return (
    <section
      id="five-landmarks-compact"
      aria-label="Five Landmarks. One Vision."
      className="fold-safe-container relative z-[16] w-full overflow-x-clip border-t border-[#E8D0B2]/70 bg-[#F7F0E5] px-4 py-14 text-[#26251F] sm:px-8 sm:py-16 md:py-20 [@media(min-width:1200px)_and_(min-height:640px)_and_(min-aspect-ratio:11/10)]:hidden"
    >
      {/* Subtle botanical corner leaf accents */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute top-0 right-0 h-28 w-28 text-[#77775E] opacity-[0.12]"
        fill="none"
      >
        <path
          d="M118 4C82 10 56 32 42 66C76 58 102 36 118 4Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M114 26C92 34 74 52 64 78"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute bottom-0 left-0 h-28 w-28 text-[#77775E] opacity-[0.12]"
        fill="none"
      >
        <path
          d="M2 116C38 110 64 88 78 54C44 62 18 84 2 116Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M6 94C28 86 46 68 56 42"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[1120px]">
        {/* Section Heading */}
        <div className="max-w-2xl md:mx-auto md:text-center">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#77775E]">
            OUR PROJECTS
          </p>
          <h2 className="mt-2.5 font-serif text-[clamp(32px,7.5vw,48px)] font-normal leading-[1.06] tracking-[-0.015em] text-[#26251F]">
            Five Landmarks.
            <br />
            One Vision.
          </h2>
          <p className="mt-3 font-sans text-[15px] leading-[1.55] text-[#26251F]/80 sm:text-base">
            A portfolio of thoughtfully planned plotted communities, each with
            its own character and purpose.
          </p>
        </div>

        {/* Responsive 5-Project Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {ALL_PROJECTS.map((project) => {
            const media = PROJECT_VIDEO_MAP[project.slug];
            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                aria-label={`Explore ${project.officialTitle}`}
                className="group flex items-center gap-4 rounded-[16px] border border-[#E8D0B2] bg-[#FFFFFF]/65 p-3 transition-colors hover:border-[#77775E] hover:bg-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#303821] min-[600px]:flex-col min-[600px]:items-stretch min-[600px]:p-3.5"
              >
                <div className="relative aspect-[16/10] w-32 shrink-0 overflow-hidden rounded-[12px] bg-[#222719] min-[600px]:w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={media.poster}
                    alt={project.officialTitle}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex min-w-0 flex-1 items-center justify-between gap-3 min-[600px]:px-1 min-[600px]:pt-1 min-[600px]:pb-0.5">
                  <div className="min-w-0">
                    <h3 className="truncate font-serif text-lg font-medium leading-snug text-[#26251F] sm:text-xl">
                      {project.officialTitle}
                    </h3>
                    <p className="mt-0.5 truncate font-sans text-xs font-medium tracking-wide text-[#77775E]">
                      {project.location}
                    </p>
                  </div>

                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8D0B2] text-[#26251F] transition-colors group-hover:bg-[#303821] group-hover:text-[#F7F0E5]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
