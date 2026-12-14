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
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F4F0E5] px-6 text-center"
          role="status"
          aria-live="polite"
        >
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-[#4D593D]">
            {location}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#25251F] sm:text-6xl">
            {projectName}
          </h1>
          <div className="mt-8 h-1 w-60 overflow-hidden bg-[#B68B68]/35">
            <div
              className="h-full bg-[#626D4B] transition-[width] duration-150 ease-out"
              style={{ width: `${Math.max(progress, 4)}%` }}
            />
          </div>
          <p className="mt-3 font-sans text-xs font-medium tracking-[0.22em] text-[#25251F]/70">
            PREPARING WALKTHROUGH · {progress}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
