"use client";

import { useCallback, useEffect, useRef } from "react";
import { ChapterKeyframe } from "@/data/chapters-manifest";
import { ChapterFramePool } from "@/lib/chapter-frame-pool";
import { clamp } from "@/lib/utils";

interface ChapterCanvasStageProps {
  keyframes: ChapterKeyframe[];
  progressRef: React.MutableRefObject<number>;
  ariaLabel: string;
  bgColor?: string;
  className?: string;
}

/**
 * High-performance canvas renderer for a single project chapter.
 * - Starts its rAF loop ONLY while visible/near-viewport (0% idle CPU offscreen).
 * - Only redraws when the target frame index changes or a newly decoded frame arrives.
 * - Disposes decoded image pool when far offscreen to bound RAM usage.
 */
export function ChapterCanvasStage({
  keyframes,
  progressRef,
  ariaLabel,
  bgColor = "#25211B",
  className = "",
}: ChapterCanvasStageProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const poolRef = useRef<ChapterFramePool | null>(null);
  const lastDrawnImgRef = useRef<HTMLImageElement | null>(null);
  const lastTargetIdxRef = useRef<number>(-1);
  const needsRedrawRef = useRef<boolean>(false);
  const rafIdRef = useRef<number>(0);

  const drawImage = useCallback(
    (img: HTMLImageElement) => {
      const canvas = canvasRef.current;
      const host = hostRef.current;
      if (!canvas || !host || !img.complete || img.naturalWidth === 0) return;

      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cssW = host.clientWidth;
      const cssH = host.clientHeight;
      if (cssW === 0 || cssH === 0) return;

      const targetW = Math.round(cssW * dpr);
      const targetH = Math.round(cssH * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const viewRatio = cssW / cssH;

      let drawW: number;
      let drawH: number;
      let offsetX: number;
      let offsetY: number;

      if (viewRatio > imgRatio) {
        drawW = cssW;
        drawH = cssW / imgRatio;
        offsetX = 0;
        offsetY = (cssH - drawH) * 0.5;
      } else {
        drawH = cssH;
        drawW = cssH * imgRatio;
        offsetX = (cssWidthOrZero(cssW) - drawW) * 0.5;
        offsetY = 0;
      }

      // Only fill background if letterboxed
      if (offsetX > 0 || offsetY > 0) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, cssW, cssH);
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "medium";
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
      lastDrawnImgRef.current = img;
    },
    [bgColor]
  );

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let isNear = false;
    let lastWindowCenter = -1;

    const tick = () => {
      rafIdRef.current = 0;
      const pool = poolRef.current;
      if (!pool || !isNear || keyframes.length === 0) return;

      const p = clamp(progressRef.current, 0, 1);
      const idx = clamp(
        Math.round(p * (keyframes.length - 1)),
        0,
        keyframes.length - 1
      );

      if (Math.abs(idx - lastWindowCenter) >= 2) {
        lastWindowCenter = idx;
        pool.preloadWindow(idx, 5);
      }

      if (idx !== lastTargetIdxRef.current || needsRedrawRef.current) {
        lastTargetIdxRef.current = idx;
        needsRedrawRef.current = false;
        const img = pool.getBestFrame(idx);
        if (img && img !== lastDrawnImgRef.current) {
          drawImage(img);
        }
      }

      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafIdRef.current && isNear) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
    };

    const activatePool = () => {
      if (!poolRef.current) {
        const pool = new ChapterFramePool(keyframes, () => {
          needsRedrawRef.current = true;
          startLoop();
        });
        pool.preloadInitial();
        poolRef.current = pool;
      }
      startLoop();
    };

    const disposePool = () => {
      stopLoop();
      if (poolRef.current) {
        poolRef.current.dispose();
        poolRef.current = null;
        lastDrawnImgRef.current = null;
        lastTargetIdxRef.current = -1;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isNear = entry.isIntersecting;
        if (isNear) {
          activatePool();
        } else {
          disposePool();
        }
      },
      { rootMargin: "120% 0px 120% 0px" }
    );

    observer.observe(host);

    const resizeObserver = new ResizeObserver(() => {
      if (lastDrawnImgRef.current) {
        drawImage(lastDrawnImgRef.current);
      }
    });
    resizeObserver.observe(host);

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      disposePool();
    };
  }, [keyframes, progressRef, drawImage]);

  return (
    <div ref={hostRef} className={`relative h-full w-full overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        aria-label={ariaLabel}
        className="block h-full w-full"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}

function cssWidthOrZero(w: number): number {
  return w > 0 ? w : 0;
}
