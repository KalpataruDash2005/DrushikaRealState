"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowLeft, MapPin } from "lucide-react";
import { ProjectConfig, SceneLayoutVariant, SceneSafeArea } from "@/types";
import { ProjectFrameLoader } from "@/lib/frame-loader";
import { clamp, lerp } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ProjectScrollCanvasProps {
  project: ProjectConfig;
  loader: ProjectFrameLoader | null;
}

function getOverlayPosition(safeArea: SceneSafeArea): string {
  switch (safeArea) {
    case "top-left":
      return "top-24 left-4 sm:top-28 sm:left-10 items-start text-left";
    case "top-right":
      return "top-24 right-4 sm:top-28 sm:right-10 items-end text-right";
    case "right":
      return "bottom-20 right-4 sm:bottom-14 sm:right-10 items-end text-right";
    case "left":
    default:
      return "bottom-20 left-4 sm:bottom-14 sm:left-10 items-start text-left";
  }
}

function getPanelStyle(variant: SceneLayoutVariant, isFirst: boolean): string {
  if (isFirst) {
    return "max-w-xl rounded-3xl bg-[#F8F5EC]/88 px-6 py-5 backdrop-blur-sm sm:px-8 sm:py-7";
  }
  switch (variant) {
    case "editorial-top":
      return "max-w-lg border-l-2 border-[#657451] bg-[#F8F5EC]/90 px-6 py-4 backdrop-blur-sm sm:px-7 sm:py-5";
    case "bento-float":
      return "max-w-sm rounded-2xl border border-[#D8C4A5]/90 bg-[#FFFFFF]/94 px-5 py-4 shadow-sm backdrop-blur-sm sm:px-6 sm:py-5";
    case "split-right":
    case "split-left":
    default:
      return "max-w-md rounded-2xl border border-[#D8C4A5]/85 bg-[#F8F5EC]/92 px-5 py-4 shadow-sm backdrop-blur-sm sm:px-7 sm:py-6";
  }
}

export function ProjectScrollCanvas({
  project,
  loader,
}: ProjectScrollCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const lastDrawnImgRef = useRef<HTMLImageElement | null>(null);
  const reducedMotionRef = useRef(false);
  const rafIdRef = useRef(0);
  const lastWindowCenterRef = useRef(-100);

  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);

  const activeSceneIdxRef = useRef(0);
  const hasScrolledRef = useRef(false);

  const drawToCanvas = useCallback((img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    const host = stickyRef.current;
    if (!canvas || !host || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const cssWidth = host.clientWidth;
    const cssHeight = host.clientHeight;
    if (cssWidth === 0 || cssHeight === 0) return;

    const targetW = Math.round(cssWidth * dpr);
    const targetH = Math.round(cssHeight * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const viewRatio = cssWidth / cssHeight;

    let drawW: number;
    let drawH: number;
    let offsetX: number;
    let offsetY: number;

    if (viewRatio < 0.95) {
      drawW = cssWidth;
      drawH = cssWidth / imgRatio;
      offsetX = 0;
      offsetY = (cssHeight - drawH) * 0.5;
    } else if (viewRatio > imgRatio) {
      drawW = cssWidth;
      drawH = cssWidth / imgRatio;
      offsetX = 0;
      offsetY = (cssHeight - drawH) * 0.5;
    } else {
      drawH = cssHeight;
      drawW = cssHeight * imgRatio;
      offsetX = (cssWidth - drawW) * 0.5;
      offsetY = 0;
    }

    if (offsetX > 0 || offsetY > 0) {
      ctx.fillStyle = "#F8F5EC";
      ctx.fillRect(0, 0, cssWidth, cssHeight);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "medium";
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    lastDrawnImgRef.current = img;
  }, []);

  useEffect(() => {
    if (!loader) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mediaQuery.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mediaQuery.addEventListener("change", onMotionChange);

    const initialImg = loader.getBestAvailableFrame(0);
    if (initialImg) {
      drawToCanvas(initialImg);
    }

    const hostEl = stickyRef.current;
    const observer = hostEl
      ? new ResizeObserver(() => {
          if (lastDrawnImgRef.current) {
            drawToCanvas(lastDrawnImgRef.current);
          }
        })
      : null;
    if (hostEl && observer) {
      observer.observe(hostEl);
    }

    const tick = () => {
      rafIdRef.current = 0;
      const target = targetFrameRef.current;
      const current = currentFrameRef.current;
      const diff = Math.abs(target - current);

      const next = reducedMotionRef.current
        ? target
        : diff < 0.06
          ? target
          : lerp(current, target, project.lerpFactor);

      currentFrameRef.current = next;
      const frameIndex = clamp(
        Math.round(next),
        0,
        Math.max(project.totalFrames - 1, 0)
      );

      if (Math.abs(frameIndex - lastWindowCenterRef.current) >= 2) {
        lastWindowCenterRef.current = frameIndex;
        loader.ensureWindow(frameIndex);
      }

      const img = loader.getBestAvailableFrame(frameIndex);
      if (img && img !== lastDrawnImgRef.current) {
        drawToCanvas(img);
      }

      // Stop rAF automatically once interpolation has settled
      if (Math.abs(target - next) >= 0.06) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafIdRef.current) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    loader.setOnFrameReady(scheduleTick);

    // Synchronize scroll progress via GSAP ScrollTrigger (0 competing scroll listeners)
    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const progress = self.progress;
        const nextTarget = progress * Math.max(project.totalFrames - 1, 0);
        targetFrameRef.current = nextTarget;

        if (progress > 0.015 && !hasScrolledRef.current) {
          hasScrolledRef.current = true;
          setHasScrolled(true);
        }

        if (progressBarRef.current) {
          progressBarRef.current.style.width = `${Math.round(progress * 100)}%`;
        }

        const frameInt = Math.round(nextTarget);
        const foundIdx = project.scenes.findIndex(
          (s) => frameInt >= s.startFrame && frameInt <= s.endFrame
        );
        if (foundIdx !== -1 && foundIdx !== activeSceneIdxRef.current) {
          activeSceneIdxRef.current = foundIdx;
          setActiveSceneIdx(foundIdx);
        }

        scheduleTick();
      },
    });

    return () => {
      st.kill();
      loader.setOnFrameReady(undefined);
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      observer?.disconnect();
      mediaQuery.removeEventListener("change", onMotionChange);
    };
  }, [loader, project.totalFrames, project.lerpFactor, project.scenes, drawToCanvas]);

  const activeScene = project.scenes[activeSceneIdx] ?? project.scenes[0];
  const posClass = getOverlayPosition(activeScene?.safeArea ?? "left");
  const panelClass = getPanelStyle(
    activeScene?.layoutVariant ?? "split-left",
    activeSceneIdx === 0
  );

  return (
    <section
      id="walkthrough"
      ref={containerRef}
      aria-label={`${project.name} full-screen scroll walkthrough`}
      className="relative bg-[#F8F5EC]"
      style={{ height: `${project.scrollHeightVh}vh` }}
    >
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full overflow-hidden bg-[#F8F5EC]"
      >
        <canvas
          ref={canvasRef}
          aria-label={`${project.name} CAD walkthrough canvas`}
          className="block h-full w-full"
          style={{ width: "100%", height: "100%" }}
        />

        {/* Opening Project Identity Pill (top-left negative space, Scene 0) */}
        {activeSceneIdx === 0 && (
          <div className="pointer-events-auto absolute left-4 top-24 z-20 flex flex-col items-start gap-2 sm:left-10 sm:top-28">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D8C4A5]/90 bg-[#F8F5EC]/95 px-3.5 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#657451] shadow-sm transition-colors hover:bg-[#FFFFFF]"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>All Projects</span>
            </Link>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D8C4A5]/80 bg-[#FFFFFF]/92 px-3.5 py-1.5 shadow-sm">
              <MapPin className="h-3 w-3 text-[#657451]" />
              <span className="font-sans text-[11px] font-medium text-[#34352F]">
                {project.officialTitle} · {project.location}
              </span>
            </div>
          </div>
        )}

        {/* Editorial Scene Overlay in Safe Negative Space */}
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
                className={`pointer-events-auto ${panelClass}`}
              >
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#657451]">
                  {activeScene.eyebrow}
                </p>
                {activeSceneIdx === 0 ? (
                  <h1 className="mt-2 font-serif text-4xl font-semibold uppercase leading-[1.02] tracking-tight text-[#34352F] sm:text-5xl">
                    {activeScene.title}
                  </h1>
                ) : (
                  <h2 className="mt-1.5 font-serif text-2xl font-medium leading-tight text-[#34352F] sm:text-3xl">
                    {activeScene.title}
                  </h2>
                )}
                <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#34352F]/85">
                  {activeScene.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* Quiet Bottom-Right Scroll Cue & Progress */}
        <div className="pointer-events-none absolute bottom-5 right-4 z-20 flex items-center gap-3 sm:bottom-8 sm:right-10">
          {!hasScrolled && (
            <div className="hidden items-center gap-2 rounded-full border border-[#D8C4A5]/90 bg-[#F8F5EC]/95 px-4 py-2 text-xs font-medium tracking-wide text-[#394C37] shadow-sm sm:flex">
              <span>Scroll to explore</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </div>
          )}
          <div className="flex items-center gap-4 rounded-full border border-[#D8C4A5]/90 bg-[#F8F5EC]/95 px-4 py-2 shadow-sm backdrop-blur-sm">
            <div className="h-[2px] w-20 overflow-hidden rounded-full bg-[#D8C4A5]/60 sm:w-28">
              <div
                ref={progressBarRef}
                className="h-full bg-[#657451]"
                style={{ width: "0%" }}
              />
            </div>
            <span className="font-serif text-lg font-medium tracking-tight text-[#34352F]">
              {String(activeSceneIdx + 1).padStart(2, "0")}
              <span className="text-xs text-[#657451]">
                /{String(project.scenes.length).padStart(2, "0")}
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
