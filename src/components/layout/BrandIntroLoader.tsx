"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ALL_PROJECTS } from "@/data/projects";
import {
  LoaderState,
  runCriticalAssetLoader,
  TrackedAssetSpec,
} from "@/lib/critical-asset-loader";

const SESSION_KEY = "drushika_brand_intro_seen";
const HERO_IMAGE_URL = "/images/drushika-hero-entrance.webp";

const CRITICAL_ASSETS: TrackedAssetSpec[] = [
  { id: "fonts", url: "fonts", kind: "fonts", critical: true, timeoutMs: 2000 },
  {
    id: "hero-entrance",
    url: HERO_IMAGE_URL,
    kind: "image",
    critical: true,
    timeoutMs: 4200,
  },
  {
    id: "chapter-01-opening",
    url: "/media/chapters/drushika-imperial/kf_001.webp",
    kind: "image",
    critical: false,
    timeoutMs: 3200,
  },
];

export function BrandIntroLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [loaderState, setLoaderState] = useState<LoaderState>("INITIALIZING");
  const [reducedMotion, setReducedMotion] = useState(false);
  const dismissedRef = useRef(false);
  const cleanupRef = useRef<(() => void) | null>(null);

  const projectSubtitle = useMemo(
    () =>
      ALL_PROJECTS.slice(0, 3)
        .map((p) => p.name.replace(/^Drushika\s+/i, "").toUpperCase())
        .join(" · "),
    []
  );

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    cleanupRef.current?.();
    cleanupRef.current = null;

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
    setLoaderState("REVEALING_HOMEPAGE");
    setVisible(false);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const rafInit = window.requestAnimationFrame(() => {
      setReducedMotion(mq.matches);
    });

    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        const hideId = window.requestAnimationFrame(() => {
          dismissedRef.current = true;
          setVisible(false);
        });
        return () => {
          window.cancelAnimationFrame(rafInit);
          window.cancelAnimationFrame(hideId);
        };
      }
    } catch {
      // Ignore storage restrictions
    }

    let revealTimer = 0;

    const stopTracker = runCriticalAssetLoader(
      CRITICAL_ASSETS,
      (snap) => {
        if (dismissedRef.current) return;
        setProgress(snap.progress);
        setLoaderState(snap.state);

        if (snap.state === "READY" || snap.state === "ERROR_RECOVERY") {
          // Brief cinematic pause at 100% before revealing homepage
          const holdMs = mq.matches ? 120 : 420;
          revealTimer = window.setTimeout(() => {
            dismiss();
          }, holdMs);
        }
      },
      5500
    );

    cleanupRef.current = stopTracker;

    return () => {
      window.cancelAnimationFrame(rafInit);
      window.clearTimeout(revealTimer);
      stopTracker();
    };
  }, [dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: reducedMotion ? 0 : "-3%" }}
          transition={{ duration: reducedMotion ? 0.2 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex h-[100dvh] flex-col justify-between overflow-hidden bg-[#25251F] px-5 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] text-[#F4F0E5] sm:px-12 sm:py-10"
          role="status"
          aria-live="polite"
          data-loader-state={loaderState}
        >
          {/* Full-Bleed Architectural Entrance Visual (No Empty Box) */}
          <motion.div
            initial={{ scale: reducedMotion ? 1 : 1.07, opacity: 0.45 }}
            animate={{ scale: 1, opacity: 0.68 }}
            transition={{ duration: reducedMotion ? 0.2 : 2.6, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 z-0"
          >
            <Image
              src={HERO_IMAGE_URL}
              alt="Drushika Real Estate architectural entrance"
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover object-[56%_center] sm:object-center"
            />
          </motion.div>

          {/* Deep Charcoal + Muted Olive Atmospheric Scrim */}
          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#25251F]/85 via-[#4D593D]/40 to-[#25251F]/92" />

          {/* Top Brand Bar */}
          <div className="relative z-10 flex items-start justify-between">
            <div className="flex items-center gap-3">
              <Image
                src="/images/drushika-logo.webp"
                alt="Drushika Real Estate emblem"
                width={40}
                height={40}
                priority
                className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
              />
              <div className="flex flex-col">
                <span className="font-serif text-xl font-medium uppercase tracking-[0.28em] text-[#FFFFFF] sm:text-2xl">
                  DRUSHIKA
                </span>
                <span className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.38em] text-[#B68B68]">
                  REAL ESTATE
                </span>
              </div>
            </div>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[#F4F0E5]/80">
              Super Corridor · Indore
            </span>
          </div>

          {/* Center Editorial Introduction */}
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <motion.h2
              initial={{ opacity: reducedMotion ? 1 : 0.45, y: reducedMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0.15 : 0.7, ease: "easeOut" }}
              className="font-serif text-[clamp(2.25rem,5.2vw,4.5rem)] font-normal leading-[1.02] tracking-wide text-[#FFFFFF] drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]"
            >
              Drushika Real Estate
            </motion.h2>
            <motion.p
              initial={{ opacity: reducedMotion ? 1 : 0.35, y: reducedMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0.15 : 0.7, delay: 0.08, ease: "easeOut" }}
              className="mt-4 font-sans text-[11px] font-medium uppercase tracking-[0.32em] text-[#B68B68] sm:text-xs"
            >
              {projectSubtitle}
            </motion.p>
          </div>

          {/* Bottom Real Progress Indicator + Skip */}
          <div className="relative z-10 w-full">
            <div className="mb-3 flex items-center justify-between gap-4 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#F4F0E5]/85">
              <span>ENTERING TOWNSHIP EXPERIENCE</span>
              <div className="flex items-center gap-6">
                <span className="tabular-nums text-[#B68B68]">
                  {String(progress).padStart(2, "0")}%
                </span>
                <button
                  type="button"
                  onClick={dismiss}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center underline decoration-[#B68B68]/70 underline-offset-4 transition-colors hover:text-[#FFFFFF]"
                >
                  Skip
                </button>
              </div>
            </div>
            <div className="h-[1.5px] w-full overflow-hidden bg-[#B68B68]/25">
              <div
                className="h-full bg-[#B68B68] transition-[width] duration-200 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
