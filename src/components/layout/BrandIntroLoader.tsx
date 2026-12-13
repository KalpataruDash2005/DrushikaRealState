"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SESSION_KEY = "drushika_brand_intro_seen";
const HERO_ASSET_URL = "/images/drushika-entrance-wide-2k.webp";

export function BrandIntroLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(8);
  const heroReadyRef = useRef(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        const hideId = window.requestAnimationFrame(() => setVisible(false));
        return () => window.cancelAnimationFrame(hideId);
      }
    } catch {
      // Ignore storage restrictions
    }

    // Preload only essential hero image before revealing homepage
    const heroImg = new window.Image();
    heroImg.onload = () => {
      heroReadyRef.current = true;
    };
    heroImg.onerror = () => {
      heroReadyRef.current = true;
    };
    heroImg.src = HERO_ASSET_URL;

    const startTime = performance.now();
    const durationMs = 2800;
    const raf = { id: 0 };

    const showFrame = window.requestAnimationFrame(() => {
      setVisible(true);
    });

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
      setProgress(pct);
      if (elapsed < durationMs || (!heroReadyRef.current && elapsed < 4000)) {
        raf.id = window.requestAnimationFrame(tick);
      } else {
        dismiss();
      }
    };

    raf.id = window.requestAnimationFrame(tick);

    const safetyTimer = window.setTimeout(() => {
      dismiss();
    }, 4200);

    return () => {
      window.cancelAnimationFrame(showFrame);
      window.cancelAnimationFrame(raf.id);
      window.clearTimeout(safetyTimer);
    };
  }, [dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-4%" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#25211B] px-6 py-8 text-[#F8F5EC] sm:px-10 sm:py-10"
          role="status"
          aria-live="polite"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <span className="font-serif text-lg uppercase tracking-[0.28em] text-[#E8C58A]">
              Drushika
            </span>
            <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#F8F5EC]/65">
              Super Corridor · Indore
            </span>
          </div>

          {/* Center Peacock Feather Brand Film */}
          <div className="mx-auto flex w-full max-w-md flex-col items-center">
            <div className="w-full overflow-hidden rounded-2xl border border-[#D8C4A5]/25 bg-[#1D1914] p-1.5 shadow-2xl">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#2A251E]">
                <video
                  ref={videoRef}
                  src="/media/loader/brand-intro.mp4"
                  autoPlay
                  muted
                  playsInline
                  onEnded={() => {
                    if (heroReadyRef.current) dismiss();
                  }}
                  onError={dismiss}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <p className="mt-6 font-serif text-xl tracking-[0.14em] text-[#F8F5EC]">
              Drushika Real Estate
            </p>
            <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.28em] text-[#D8C4A5]/80">
              Vrindavan · Imperial · Ayodhyapuram
            </p>
          </div>

          {/* Bottom Full-Width Refined Progress Line */}
          <div className="w-full">
            <div className="mb-3 flex items-center justify-between font-sans text-[11px] uppercase tracking-[0.22em] text-[#D8C4A5]/80">
              <span>Entering Township Film</span>
              <div className="flex items-center gap-5">
                <span>{String(progress).padStart(2, "0")}%</span>
                <button
                  type="button"
                  onClick={dismiss}
                  className="underline underline-offset-4 transition-colors hover:text-[#FFFBF4]"
                >
                  Skip
                </button>
              </div>
            </div>
            <div className="h-[1px] w-full overflow-hidden bg-[#D8C4A5]/25">
              <div
                className="h-full bg-[#E8C58A] transition-[width] duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
