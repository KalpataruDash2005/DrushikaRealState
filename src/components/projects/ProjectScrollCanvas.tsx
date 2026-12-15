"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowLeft, MapPin } from "lucide-react";
import { ProjectConfig, SceneLayoutVariant, SceneSafeArea } from "@/types";
import { PROJECT_VIDEO_MAP } from "@/data/project-videos";
import { NativeVideoStage } from "@/components/homepage/NativeVideoStage";
import { clamp } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ProjectScrollCanvasProps {
  project: ProjectConfig;
}

function getOverlayPosition(safeArea: SceneSafeArea, isFirst: boolean): string {
  if (isFirst) {
    return "bottom-20 left-4 right-4 sm:right-auto sm:bottom-14 sm:left-10 items-start text-left";
  }
  switch (safeArea) {
    case "top-left":
      return "bottom-20 left-4 right-4 sm:right-auto sm:bottom-auto sm:top-28 sm:left-10 items-start text-left";
    case "top-right":
      return "bottom-20 left-4 right-4 sm:left-auto sm:bottom-auto sm:top-28 sm:right-10 items-end text-right";
    case "right":
      return "bottom-20 left-4 right-4 sm:left-auto sm:bottom-14 sm:right-10 items-end text-right";
    case "left":
    default:
      return "bottom-20 left-4 right-4 sm:right-auto sm:bottom-14 sm:left-10 items-start text-left";
  }
}

function getPanelStyle(variant: SceneLayoutVariant, isFirst: boolean): string {
  if (isFirst) {
    return "max-w-xl rounded-tr-[32px] border border-[#D1B89F] bg-[#F6EDE2]/94 px-6 py-5 backdrop-blur-sm sm:px-8 sm:py-7";
  }
  switch (variant) {
    case "editorial-top":
      return "max-w-lg border-l-2 border-[#6B7058] bg-[#F6EDE2]/94 px-6 py-4 backdrop-blur-sm sm:px-7 sm:py-5";
    case "bento-float":
      return "max-w-sm rounded-tl-[28px] border border-[#D1B89F] bg-[#F6EDE2]/95 px-5 py-4 backdrop-blur-sm sm:px-6 sm:py-5";
    case "split-right":
    case "split-left":
    default:
      return "max-w-md rounded-tr-[28px] border border-[#D1B89F] bg-[#F6EDE2]/94 px-5 py-4 backdrop-blur-sm sm:px-7 sm:py-6";
  }
}

export function ProjectScrollCanvas({ project }: ProjectScrollCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<number>(0);

  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);

  const activeSceneIdxRef = useRef(0);
  const hasScrolledRef = useRef(false);

  const videoSource = PROJECT_VIDEO_MAP[project.slug];

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const progress = self.progress;
        progressRef.current = progress;

        if (progress > 0.015 && !hasScrolledRef.current) {
          hasScrolledRef.current = true;
          setHasScrolled(true);
        }

        if (progressBarRef.current) {
          progressBarRef.current.style.width = `${Math.round(progress * 100)}%`;
        }

        const approxIdx = clamp(
          Math.floor(progress * project.scenes.length),
          0,
          Math.max(project.scenes.length - 1, 0)
        );
        if (approxIdx !== activeSceneIdxRef.current) {
          activeSceneIdxRef.current = approxIdx;
          setActiveSceneIdx(approxIdx);
        }
      },
    });

    return () => {
      st.kill();
    };
  }, [project.scenes.length]);

  const activeScene = project.scenes[activeSceneIdx] ?? project.scenes[0];
  const posClass = getOverlayPosition(activeScene?.safeArea ?? "left", activeSceneIdx === 0);
  const panelClass = getPanelStyle(
    activeScene?.layoutVariant ?? "split-left",
    activeSceneIdx === 0
  );

  return (
    <section
      id="walkthrough"
      ref={containerRef}
      aria-label={`${project.name} full-screen scroll walkthrough`}
      className="relative bg-[#F4F0E5]"
      style={{ height: `${project.scrollHeightVh}vh` }}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#25251F]">
        <NativeVideoStage
          video={videoSource}
          ariaLabel={`${project.name} architectural walkthrough video`}
          isPriority={true}
        />

        {activeSceneIdx === 0 && (
          <div className="pointer-events-auto absolute left-4 top-[max(4.75rem,calc(env(safe-area-inset-top)+4.25rem))] z-20 flex max-w-[calc(100vw-2rem)] flex-col items-start gap-2 sm:left-10 sm:top-28">
            <Link
              href="/projects"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#B68B68]/60 bg-[#F4F0E5]/95 px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4D593D] transition-colors hover:bg-[#FFFFFF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Projects</span>
            </Link>
            <div className="inline-flex items-center gap-1.5 border border-[#B68B68]/55 bg-[#F4F0E5]/95 px-3.5 py-1.5">
              <MapPin className="h-3 w-3 shrink-0 text-[#4D593D]" />
              <span className="font-sans text-[11px] font-medium text-[#25251F]">
                {project.officialTitle} · {project.location}
              </span>
            </div>
          </div>
        )}

        {activeScene && (
          <div
            className={`pointer-events-none absolute z-20 flex flex-col ${posClass}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScene.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                className={`pointer-events-auto max-h-[46svh] overflow-y-auto sm:max-h-none sm:overflow-visible ${panelClass}`}
              >
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#4D593D]">
                  {activeScene.eyebrow}
                </p>
                {activeSceneIdx === 0 ? (
                  <h1 className="mt-2 font-serif text-[clamp(1.75rem,5vw,3rem)] font-semibold uppercase leading-[1.02] tracking-tight text-[#25251F]">
                    {activeScene.title}
                  </h1>
                ) : (
                  <h2 className="mt-1.5 font-serif text-[clamp(1.35rem,3.5vw,1.875rem)] font-medium leading-tight text-[#25251F]">
                    {activeScene.title}
                  </h2>
                )}
                <p className="mt-2.5 font-sans text-sm leading-[1.6] text-[#25251F]/85">
                  {activeScene.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        <div className="pointer-events-none absolute bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-20 flex items-center gap-3 sm:bottom-8 sm:right-10">
          {!hasScrolled && (
            <div className="hidden items-center gap-2 rounded-full border border-[#B68B68]/60 bg-[#F4F0E5]/95 px-4 py-2 text-xs font-medium tracking-wide text-[#4D593D] sm:flex">
              <span>Scroll to explore</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </div>
          )}
          <div className="flex items-center gap-4 rounded-full border border-[#B68B68]/60 bg-[#F4F0E5]/95 px-4 py-2 backdrop-blur-sm">
            <div className="h-[2px] w-20 overflow-hidden rounded-full bg-[#B68B68]/40 sm:w-28">
              <div
                ref={progressBarRef}
                className="h-full bg-[#626D4B]"
                style={{ width: "0%" }}
              />
            </div>
            <span className="font-serif text-lg font-medium tracking-tight text-[#25251F]">
              {String(activeSceneIdx + 1).padStart(2, "0")}
              <span className="text-xs text-[#4D593D]">
                /{String(project.scenes.length).padStart(2, "0")}
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
