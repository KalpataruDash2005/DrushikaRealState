"use client";

import { AnimatePresence, motion } from "framer-motion";

interface ProjectLoaderStageProps {
  visible: boolean;
  projectName: string;
  location: string;
  progress: number;
}

export function ProjectLoaderStage({
  visible,
  projectName,
  location,
  progress,
}: ProjectLoaderStageProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F8F5EC] px-6 text-center"
          role="status"
          aria-live="polite"
        >
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-[#657451]">
            {location}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#34352F] sm:text-6xl">
            {projectName}
          </h1>
          <div className="mt-8 h-1 w-60 overflow-hidden rounded-full bg-[#D8C4A5]/50">
            <div
              className="h-full rounded-full bg-[#657451] transition-[width] duration-150 ease-out"
              style={{ width: `${Math.max(progress, 4)}%` }}
            />
          </div>
          <p className="mt-3 font-sans text-xs font-medium tracking-[0.22em] text-[#34352F]/70">
            PREPARING WALKTHROUGH · {progress}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
