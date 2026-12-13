"use client";

import { useEffect, useRef } from "react";
import { ALL_PROJECTS } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ChapterProgressHudProps {
  activeChapterIdx: number; // -1 when outside chapters
  chapterProgressRef: React.MutableRefObject<number>;
}

export function ChapterProgressHud({
  activeChapterIdx,
  chapterProgressRef,
}: ChapterProgressHudProps) {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeChapterIdx < 0 || activeChapterIdx >= ALL_PROJECTS.length) {
      return;
    }

    let rafId = 0;
    let lastPct = -1;

    const syncBar = () => {
      const pct = Math.round(chapterProgressRef.current * 100);
      if (pct !== lastPct && barRef.current) {
        lastPct = pct;
        barRef.current.style.width = `${pct}%`;
      }
      rafId = window.requestAnimationFrame(syncBar);
    };

    rafId = window.requestAnimationFrame(syncBar);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeChapterIdx, chapterProgressRef]);

  if (activeChapterIdx < 0 || activeChapterIdx >= ALL_PROJECTS.length) {
    return null;
  }

  const activeProject = ALL_PROJECTS[activeChapterIdx];

  const jumpToChapter = (idx: number) => {
    const id = `chapter-${String(idx + 1).padStart(2, "0")}`;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <aside
      aria-label="Chapter progress indicator"
      className="pointer-events-none fixed bottom-4 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-4 rounded-full border border-[#D8C4A5]/60 bg-[#25211B]/85 px-4 py-2 text-[#F8F5EC] shadow-lg md:flex"
    >
      <div className="flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.2em]">
        <span className="text-[#E8C58A]">
          {String(activeChapterIdx + 1).padStart(2, "0")}
        </span>
        <span className="opacity-45">/</span>
        <span className="opacity-65">05</span>
        <span className="mx-1 opacity-30">·</span>
        <span className="max-w-[160px] truncate">{activeProject.name}</span>
      </div>

      {/* Thin progress bar updated via ref (0 React re-renders) */}
      <div className="h-[2px] w-14 overflow-hidden rounded-full bg-[#F8F5EC]/20">
        <div
          ref={barRef}
          className="h-full bg-[#E8C58A]"
          style={{ width: "0%" }}
        />
      </div>

      {/* Interactive Chapter Dots */}
      <div className="pointer-events-auto flex items-center gap-1.5">
        {ALL_PROJECTS.map((proj, idx) => (
          <button
            key={proj.slug}
            type="button"
            onClick={() => jumpToChapter(idx)}
            aria-label={`Jump to Chapter ${idx + 1}: ${proj.name}`}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              idx === activeChapterIdx
                ? "w-5 bg-[#E8C58A]"
                : "w-2 bg-[#F8F5EC]/35 hover:bg-[#F8F5EC]/75"
            )}
          />
        ))}
      </div>
    </aside>
  );
}
